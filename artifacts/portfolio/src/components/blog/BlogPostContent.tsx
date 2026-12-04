import type { ReactNode } from "react";

type BlogPostContentProps = {
  body: string;
};

type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; language: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

function tableCells(line: string) {
  return line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
}

function isTableDivider(line: string) {
  const cells = tableCells(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function parseBody(body: string): Block[] {
  const blocks: Block[] = [];
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) blocks.push({ type: "paragraph", text: paragraph.join(" ") });
    paragraph = [];
  };

  const flushList = () => {
    if (list.length) blocks.push({ type: "list", items: list });
    list = [];
  };

  const flush = () => {
    flushParagraph();
    flushList();
  };

  for (let index = 0; index < lines.length; index += 1) {
    const rawLine = lines[index];
    const line = rawLine.trim();

    if (line.startsWith("```")) {
      flush();
      const language = line.slice(3).trim();
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        code.push(lines[index]);
        index += 1;
      }
      blocks.push({ type: "code", language, text: code.join("\n") });
      continue;
    }

    if (line.includes("|") && index + 1 < lines.length && isTableDivider(lines[index + 1])) {
      flush();
      const headers = tableCells(line);
      const rows: string[][] = [];
      index += 2;
      while (index < lines.length && lines[index].trim().includes("|")) {
        rows.push(tableCells(lines[index]));
        index += 1;
      }
      index -= 1;
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    if (!line) {
      flush();
      continue;
    }

    if (line.startsWith("### ")) {
      flush();
      blocks.push({ type: "heading", level: 3, text: line.slice(4) });
      continue;
    }

    if (line.startsWith("## ")) {
      flush();
      blocks.push({ type: "heading", level: 2, text: line.slice(3) });
      continue;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      list.push(line.slice(2));
      continue;
    }

    if (line.startsWith("> ")) {
      flush();
      blocks.push({ type: "quote", text: line.slice(2) });
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flush();
  return blocks;
}

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*.+?\*\*|`.+?`|\[[^\]]+\]\([^)]+\))/g);

  return tokens.filter(Boolean).map((token, index) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return <strong key={index} className="font-semibold text-foreground">{token.slice(2, -2)}</strong>;
    }

    if (token.startsWith("`") && token.endsWith("`")) {
      return <code key={index} className="bg-primary/10 px-1.5 py-0.5 font-mono text-[0.88em] text-foreground">{token.slice(1, -1)}</code>;
    }

    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return <a key={index} href={link[2]} target="_blank" rel="noreferrer" className="editorial-link">{link[1]}</a>;
    }

    return token;
  });
}

export function BlogPostContent({ body }: BlogPostContentProps) {
  return (
    <div className="font-reading text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
      {parseBody(body).map((block, index): ReactNode => {
        if (block.type === "heading") {
          const className = block.level === 2
            ? "mb-4 mt-12 font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
            : "mb-3 mt-9 font-serif text-2xl font-semibold leading-tight text-foreground sm:text-3xl";
          return block.level === 2
            ? <h2 key={index} className={className}>{renderInline(block.text)}</h2>
            : <h3 key={index} className={className}>{renderInline(block.text)}</h3>;
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="my-6 list-disc space-y-2 pl-6 marker:text-primary">
              {block.items.map((item, itemIndex) => <li key={`${item}-${itemIndex}`} className="pl-1">{renderInline(item)}</li>)}
            </ul>
          );
        }

        if (block.type === "quote") {
          return <blockquote key={index} className="my-8 border-l-2 border-primary pl-6 italic text-foreground">{renderInline(block.text)}</blockquote>;
        }

        if (block.type === "code") {
          return (
            <div key={index} className="my-8 overflow-hidden border border-[#4a4037] bg-[#211d19]">
              {block.language && <div className="border-b border-[#4a4037] px-5 py-2 font-mono text-xs uppercase tracking-[0.1em] text-[#d0b36c]">{block.language}</div>}
              <pre className="overflow-x-auto p-5 font-mono text-sm leading-6 text-[#f8f5ee] sm:p-6 sm:text-base"><code>{block.text}</code></pre>
            </div>
          );
        }

        if (block.type === "table") {
          return (
            <div key={index} className="my-8 overflow-x-auto border border-border">
              <table className="w-full min-w-[34rem] border-collapse text-left text-base leading-7 sm:text-lg">
                <thead className="bg-primary/10 text-foreground">
                  <tr>{block.headers.map((header) => <th key={header} className="border-b border-r border-border px-4 py-3 font-semibold last:border-r-0">{renderInline(header)}</th>)}</tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="even:bg-card/60">
                      {block.headers.map((_, cellIndex) => <td key={cellIndex} className="border-b border-r border-border px-4 py-3 align-top last:border-r-0">{renderInline(row[cellIndex] ?? "")}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return <p key={index} className="my-6">{renderInline(block.text)}</p>;
      })}
    </div>
  );
}
