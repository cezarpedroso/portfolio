import { useEffect, useState } from "react";
import { Link } from "wouter";
import { formatBlogDate, loadBlogPosts, type BlogPost } from "@/lib/blog";

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    loadBlogPosts(controller.signal)
      .then(setPosts)
      .catch((reason: Error) => {
        if (reason.name !== "AbortError") setError(reason.message);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  return (
    <section className="py-16 sm:py-24" aria-labelledby="blog-title">
      <h1 id="blog-title" className="border-b border-border pb-5 font-serif text-5xl font-semibold text-foreground sm:text-6xl">
        Library
      </h1>

      {loading && <p className="py-14 text-lg text-muted-foreground">Opening the archive…</p>}

      {error && <p className="py-14 text-lg text-destructive">{error}</p>}

      {!loading && !error && posts.length === 0 && (
        <div className="border-b border-border py-14">
          <h2 className="font-serif text-3xl font-semibold text-foreground">The first entry is still being written.</h2>
          <p className="mt-3 max-w-xl text-lg text-muted-foreground">Technical notes and essays will appear here as they are published.</p>
        </div>
      )}

      {!loading && posts.length > 0 && (
        <div>
          {posts.map((post) => (
            <article key={post.slug} className="grid gap-4 border-b border-border py-9 sm:grid-cols-[10rem_1fr] sm:gap-10">
              <time className="font-mono text-sm uppercase tracking-[0.08em] text-muted-foreground" dateTime={post.date}>
                {formatBlogDate(post.date)}
              </time>
              <div>
                <Link href={`/blog/${post.slug}`} className="group">
                  <h2 className="font-serif text-3xl font-semibold text-foreground transition-colors group-hover:text-primary sm:text-4xl">
                    {post.title}
                  </h2>
                </Link>
                <p className="mt-3 max-w-3xl text-lg leading-8 text-muted-foreground">{post.excerpt}</p>
                {post.tags.length > 0 && (
                  <p className="mt-4 font-mono text-sm uppercase tracking-[0.08em] text-primary">
                    {post.tags.join(" · ")}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
