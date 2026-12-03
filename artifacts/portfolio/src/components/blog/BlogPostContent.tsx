import type { ReactNode } from "react";

type BlogPostContentProps = {
  body: string;
};

type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

function parseBody(body: string): Block[] {
  const blocks: Block[] = [];
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list.length) {
      blocks.push({ type: "list", items: list });
      list = [];
    }
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      return;
    }

    if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", level: 3, text: line.slice(4) });
      return;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", level: 2, text: line.slice(3) });
      return;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      list.push(line.slice(2));
      return;
    }

    if (line.startsWith("> ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "quote", text: line.slice(2) });
      return;
    }

    flushList();
    paragraph.push(line);
  });

  flushParagraph();
  flushList();
  return blocks;
}

export function BlogPostContent({ body }: BlogPostContentProps) {
  return (
    <div className="font-reading text-xl leading-9 text-muted-foreground">
      {parseBody(body).map((block, index): ReactNode => {
        if (block.type === "heading") {
          const className =
            block.level === 2
              ? "mb-4 mt-12 font-serif text-4xl font-semibold leading-tight text-foreground"
              : "mb-3 mt-9 font-serif text-3xl font-semibold leading-tight text-foreground";
          return block.level === 2 ? (
            <h2 key={index} className={className}>{block.text}</h2>
          ) : (
            <h3 key={index} className={className}>{block.text}</h3>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="my-6 list-disc space-y-2 pl-6 marker:text-primary">
              {block.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote key={index} className="my-8 border-l-2 border-primary pl-6 italic text-foreground">
              {block.text}
            </blockquote>
          );
        }

        return <p key={index} className="my-6">{block.text}</p>;
      })}
    </div>
  );
}
