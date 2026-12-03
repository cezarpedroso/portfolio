import { useEffect, useState } from "react";
import { Link } from "wouter";
import { BlogPostContent } from "@/components/blog/BlogPostContent";
import { formatBlogDate, loadBlogPosts, type BlogPost } from "@/lib/blog";

export default function BlogPostPage({ slug }: { slug: string }) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    loadBlogPosts(controller.signal)
      .then((posts) => setPost(posts.find((item) => item.slug === slug) ?? null))
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [slug]);

  useEffect(() => {
    if (post) document.title = `${post.title} | Cezar Pedroso`;
  }, [post]);

  if (loading) {
    return <section className="py-20 text-lg text-muted-foreground">Opening the entry…</section>;
  }

  if (!post) {
    return (
      <section className="py-20">
        <h1 className="font-serif text-5xl font-semibold text-foreground">Entry not found.</h1>
        <Link href="/blog" className="button-primary mt-8">Return to the library</Link>
      </section>
    );
  }

  return (
    <article className="py-16 sm:py-24">
      <Link href="/blog" className="editorial-link text-base font-semibold">Back to the library</Link>
      <header className="mt-10 border-b border-border pb-10">
        <time className="font-mono text-sm uppercase tracking-[0.08em] text-primary" dateTime={post.date}>
          {formatBlogDate(post.date)}
        </time>
        <h1 className="mt-4 max-w-4xl font-serif text-5xl font-semibold leading-tight text-foreground sm:text-7xl">
          {post.title}
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-8 text-muted-foreground">{post.excerpt}</p>
      </header>
      <div className="mx-auto max-w-3xl pt-4">
        <BlogPostContent body={post.body} />
      </div>
    </article>
  );
}
