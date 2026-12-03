import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Check, ExternalLink, Loader2, LockKeyhole, Save } from "lucide-react";
import { BlogPostContent } from "@/components/blog/BlogPostContent";
import { formatBlogDate, loadBlogPosts, slugify, type BlogPost } from "@/lib/blog";

const githubOwner = "cezarpedroso";
const githubRepository = "portfolio";
const githubBranch = "main";
const postsPath = "artifacts/portfolio/public/posts.json";
const apiUrl = `https://api.github.com/repos/${githubOwner}/${githubRepository}/contents/${postsPath}`;
const tokenStorageKey = "portfolio-editor-github-token";
const editorAccessKey = "portfolio-editor-access";
const editorPassword = "2005";

type GitHubFile = {
  content: string;
  sha: string;
};

type GitHubUpdate = {
  commit?: {
    html_url?: string;
  };
  message?: string;
};

function localDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const emptyPost = (): BlogPost => ({
  title: "",
  slug: "",
  date: localDate(),
  excerpt: "",
  body: "",
  tags: [],
});

function decodeBase64(value: string) {
  const binary = window.atob(value.replace(/\n/g, ""));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeBase64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return window.btoa(binary);
}

function githubHeaders(token: string) {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token.trim()}`,
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

export default function Editor() {
  const [accessGranted, setAccessGranted] = useState(() => window.sessionStorage.getItem(editorAccessKey) === "granted");
  const [password, setPassword] = useState("");
  const [accessError, setAccessError] = useState("");
  const [token, setToken] = useState(() => window.localStorage.getItem(tokenStorageKey) ?? "");
  const [rememberToken, setRememberToken] = useState(() => Boolean(window.localStorage.getItem(tokenStorageKey)));
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [post, setPost] = useState<BlogPost>(emptyPost);
  const [editingSlug, setEditingSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [commitUrl, setCommitUrl] = useState("");

  useEffect(() => {
    if (accessGranted) loadBlogPosts().then(setPosts).catch(() => setPosts([]));
  }, [accessGranted]);

  const tagsText = useMemo(() => post.tags.join(", "), [post.tags]);

  const unlockEditor = (event: FormEvent) => {
    event.preventDefault();
    if (password !== editorPassword) {
      setAccessError("That password is not correct.");
      return;
    }

    window.sessionStorage.setItem(editorAccessKey, "granted");
    setAccessGranted(true);
    setPassword("");
    setAccessError("");
  };

  const updateToken = (value: string) => {
    setToken(value);
    if (rememberToken) {
      if (value) window.localStorage.setItem(tokenStorageKey, value);
      else window.localStorage.removeItem(tokenStorageKey);
    }
  };

  const updateRememberToken = (remember: boolean) => {
    setRememberToken(remember);
    if (remember && token) window.localStorage.setItem(tokenStorageKey, token);
    else window.localStorage.removeItem(tokenStorageKey);
  };

  const selectPost = (slug: string) => {
    setEditingSlug(slug);
    setMessage("");
    setError("");
    setCommitUrl("");
    setSlugTouched(Boolean(slug));
    setPost(posts.find((item) => item.slug === slug) ?? emptyPost());
  };

  const updateTitle = (title: string) => {
    setPost((current) => ({
      ...current,
      title,
      slug: slugTouched ? current.slug : slugify(title),
    }));
  };

  const publishPost = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setCommitUrl("");

    if (!token.trim()) {
      setError("Paste a GitHub token before publishing.");
      return;
    }

    if (!post.title.trim() || !post.slug.trim() || !post.date || !post.excerpt.trim() || !post.body.trim()) {
      setError("Complete the title, slug, date, summary, and body.");
      return;
    }

    setPublishing(true);

    try {
      const headers = githubHeaders(token);
      const currentResponse = await fetch(`${apiUrl}?ref=${githubBranch}`, { headers });

      if (!currentResponse.ok) {
        const failure = (await currentResponse.json().catch(() => ({}))) as GitHubUpdate;
        throw new Error(failure.message || "GitHub could not open the posts file.");
      }

      const currentFile = (await currentResponse.json()) as GitHubFile;
      const currentPosts = JSON.parse(decodeBase64(currentFile.content)) as BlogPost[];
      const normalizedPost: BlogPost = {
        ...post,
        title: post.title.trim(),
        slug: slugify(post.slug),
        excerpt: post.excerpt.trim(),
        body: post.body.trim(),
        tags: post.tags.map((tag) => tag.trim()).filter(Boolean),
      };

      const slugToReplace = editingSlug || normalizedPost.slug;
      const duplicate = currentPosts.some(
        (item) => item.slug === normalizedPost.slug && item.slug !== slugToReplace,
      );
      if (duplicate) throw new Error("Another post already uses this slug.");

      const nextPosts = [
        normalizedPost,
        ...currentPosts.filter((item) => item.slug !== slugToReplace),
      ].sort((a, b) => b.date.localeCompare(a.date));

      const updateResponse = await fetch(apiUrl, {
        method: "PUT",
        headers: {
          ...headers,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: `${editingSlug ? "Update" : "Publish"} blog post: ${normalizedPost.title}`,
          content: encodeBase64(`${JSON.stringify(nextPosts, null, 2)}\n`),
          sha: currentFile.sha,
          branch: githubBranch,
        }),
      });

      const result = (await updateResponse.json().catch(() => ({}))) as GitHubUpdate;
      if (!updateResponse.ok) {
        throw new Error(result.message || "GitHub could not publish the post.");
      }

      setPosts(nextPosts);
      setPost(normalizedPost);
      setEditingSlug(normalizedPost.slug);
      setSlugTouched(true);
      setCommitUrl(result.commit?.html_url ?? "");
      setMessage("Published. Vercel will deploy the new entry after GitHub finishes the commit.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The post could not be published.");
    } finally {
      setPublishing(false);
    }
  };

  if (!accessGranted) {
    return (
      <section className="flex min-h-[calc(100vh-13rem)] items-center py-12 sm:py-16">
        <form onSubmit={unlockEditor} className="mx-auto w-full max-w-md border border-border bg-card p-6 sm:p-8">
          <LockKeyhole className="h-8 w-8 text-primary" aria-hidden="true" />
          <h1 className="mt-5 font-serif text-4xl font-semibold text-foreground">Editor access</h1>
          <p className="mt-3 text-base leading-7 text-muted-foreground">Enter the password to open the private publishing tool.</p>

          <label className="mt-7 block">
            <span className="text-base font-semibold text-foreground">Password</span>
            <input
              type="password"
              inputMode="numeric"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setAccessError("");
              }}
              autoComplete="current-password"
              autoFocus
              className="mt-2 h-12 w-full border border-input bg-background px-4 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </label>

          {accessError && <p className="mt-3 text-sm font-semibold text-destructive" role="alert">{accessError}</p>}

          <button type="submit" className="button-primary mt-6 w-full justify-center">
            Unlock editor
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="border-b border-border pb-8">
        <p className="font-mono text-sm uppercase tracking-[0.1em] text-primary">Private publishing tool</p>
        <h1 className="mt-3 font-serif text-5xl font-semibold text-foreground sm:text-6xl">Blog editor</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
          Write an entry here and publish it directly to the portfolio repository. Your token is sent only to GitHub and can optionally be remembered on this device.
        </p>
      </div>

      <div className="mt-8 border border-border bg-card p-5 sm:p-6">
        <h2 className="font-serif text-2xl font-semibold text-foreground">One-time GitHub setup</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-7 text-muted-foreground">
          <li>Create a fine-grained personal access token for only <strong className="text-foreground">cezarpedroso/portfolio</strong>.</li>
          <li>Give it <strong className="text-foreground">Contents: Read and write</strong> permission.</li>
          <li>Paste it below, then choose whether this browser should remember it. Do not commit or share the token.</li>
        </ol>
        <a
          href="https://github.com/settings/personal-access-tokens/new"
          target="_blank"
          rel="noreferrer"
          className="editorial-link mt-5 inline-flex items-center gap-2 font-semibold"
        >
          Create a fine-grained token
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <section className="mt-8 border border-border bg-card p-5 sm:p-6" aria-labelledby="deployment-guide-title">
        <div className="max-w-3xl">
          <p className="font-mono text-sm uppercase tracking-[0.1em] text-primary">Reference</p>
          <h2 id="deployment-guide-title" className="mt-2 font-serif text-3xl font-semibold text-foreground">Deployment guide</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Set up Vercel once. After that, publishing from this editor automatically starts a new deployment.
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="border border-border p-5">
            <h3 className="font-serif text-2xl font-semibold text-foreground">First deployment</h3>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-7 text-muted-foreground">
              <li>Push the portfolio repository to the <strong className="text-foreground">main</strong> branch on GitHub.</li>
              <li>In Vercel, import <strong className="text-foreground">cezarpedroso/portfolio</strong>.</li>
              <li>Set the framework preset to <strong className="text-foreground">Vite</strong>.</li>
              <li>Set the root directory to <strong className="font-mono text-foreground">artifacts/portfolio</strong>.</li>
              <li>Use <strong className="font-mono text-foreground">npm run build</strong> and output directory <strong className="font-mono text-foreground">dist</strong>, then deploy.</li>
            </ol>
          </div>

          <div className="border border-border p-5">
            <h3 className="font-serif text-2xl font-semibold text-foreground">Publish a new post</h3>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-7 text-muted-foreground">
              <li>Open <strong className="font-mono text-foreground">/editor</strong> on your deployed website.</li>
              <li>Paste your fine-grained GitHub token once, select <strong className="text-foreground">Remember token on this device</strong>, and write the post.</li>
              <li>Select <strong className="text-foreground">Publish post</strong>. The editor commits the post to GitHub.</li>
              <li>Vercel detects the commit and deploys it automatically. The entry then appears in <strong className="font-mono text-foreground">/blog</strong>.</li>
            </ol>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-base font-semibold">
          <a href="https://vercel.com/new" target="_blank" rel="noreferrer" className="editorial-link inline-flex items-center gap-2">
            Open Vercel import
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="https://vercel.com/dashboard" target="_blank" rel="noreferrer" className="editorial-link inline-flex items-center gap-2">
            Check deployments
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(24rem,.8fr)]">
        <form onSubmit={publishPost} className="space-y-6">
          <label className="block">
            <span className="text-base font-semibold text-foreground">GitHub token</span>
            <input
              type="password"
              value={token}
              onChange={(event) => updateToken(event.target.value)}
              autoComplete="off"
              placeholder="github_pat_…"
              className="mt-2 h-12 w-full border border-input bg-card px-4 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </label>

          <label className="flex items-start gap-3 border border-border bg-card p-4">
            <input
              type="checkbox"
              checked={rememberToken}
              onChange={(event) => updateRememberToken(event.target.checked)}
              className="mt-1 h-4 w-4 accent-primary"
            />
            <span>
              <span className="block text-base font-semibold text-foreground">Remember token on this device</span>
              <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                Stored only in this browser. Uncheck this option to forget it immediately.
              </span>
            </span>
          </label>

          <label className="block">
            <span className="text-base font-semibold text-foreground">Edit an existing post</span>
            <select
              value={editingSlug}
              onChange={(event) => selectPost(event.target.value)}
              className="mt-2 h-12 w-full border border-input bg-card px-4 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            >
              <option value="">Create a new post</option>
              {posts.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
            </select>
          </label>

          <div className="grid gap-5 sm:grid-cols-[1fr_12rem]">
            <label className="block">
              <span className="text-base font-semibold text-foreground">Title</span>
              <input
                value={post.title}
                onChange={(event) => updateTitle(event.target.value)}
                className="mt-2 h-12 w-full border border-input bg-card px-4 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </label>
            <label className="block">
              <span className="text-base font-semibold text-foreground">Date</span>
              <input
                type="date"
                value={post.date}
                onChange={(event) => setPost((current) => ({ ...current, date: event.target.value }))}
                className="mt-2 h-12 w-full border border-input bg-card px-4 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-base font-semibold text-foreground">URL slug</span>
            <input
              value={post.slug}
              onChange={(event) => {
                setSlugTouched(true);
                setPost((current) => ({ ...current, slug: slugify(event.target.value) }));
              }}
              placeholder="my-post-title"
              className="mt-2 h-12 w-full border border-input bg-card px-4 font-mono text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
            <span className="mt-2 block text-sm text-muted-foreground">Your post will open at /blog/{post.slug || "my-post-title"}.</span>
          </label>

          <label className="block">
            <span className="text-base font-semibold text-foreground">Summary</span>
            <textarea
              value={post.excerpt}
              onChange={(event) => setPost((current) => ({ ...current, excerpt: event.target.value }))}
              rows={3}
              className="mt-2 w-full resize-y border border-input bg-card px-4 py-3 text-base leading-7 text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </label>

          <label className="block">
            <span className="text-base font-semibold text-foreground">Tags</span>
            <input
              value={tagsText}
              onChange={(event) => setPost((current) => ({
                ...current,
                tags: event.target.value.split(","),
              }))}
              placeholder=".NET, architecture, notes"
              className="mt-2 h-12 w-full border border-input bg-card px-4 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </label>

          <label className="block">
            <span className="text-base font-semibold text-foreground">Post body</span>
            <textarea
              value={post.body}
              onChange={(event) => setPost((current) => ({ ...current, body: event.target.value }))}
              rows={18}
              placeholder={"Start writing…\n\n## A section heading\n\n- A list item\n- Another list item"}
              className="mt-2 w-full resize-y border border-input bg-card px-4 py-3 font-mono text-base leading-7 text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
            <span className="mt-2 block text-sm leading-6 text-muted-foreground">
              Use blank lines for paragraphs, ## for headings, - for lists, and &gt; for quotes.
            </span>
          </label>

          {error && <p role="alert" className="border border-destructive/30 bg-destructive/5 px-4 py-3 text-base text-destructive">{error}</p>}
          {message && (
            <div className="border border-accent/30 bg-accent/5 px-4 py-3 text-base text-foreground">
              <p className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" aria-hidden="true" />{message}</p>
              {commitUrl && <a href={commitUrl} target="_blank" rel="noreferrer" className="editorial-link mt-2 inline-block">View the GitHub commit</a>}
            </div>
          )}

          <button type="submit" disabled={publishing} className="button-primary disabled:cursor-not-allowed disabled:opacity-60">
            {publishing ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
            {publishing ? "Publishing…" : editingSlug ? "Update post" : "Publish post"}
          </button>
        </form>

        <aside className="xl:sticky xl:top-28 xl:self-start">
          <p className="font-mono text-sm uppercase tracking-[0.1em] text-primary">Live preview</p>
          <article className="mt-3 border border-border bg-card p-6 sm:p-8">
            <time className="font-mono text-sm uppercase tracking-[0.08em] text-muted-foreground">
              {post.date ? formatBlogDate(post.date) : "Publication date"}
            </time>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-foreground">
              {post.title || "Your post title"}
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              {post.excerpt || "A short summary will appear here."}
            </p>
            <div className="mt-8 border-t border-border pt-2">
              <BlogPostContent body={post.body || "Your post preview will appear here as you write."} />
            </div>
          </article>
        </aside>
      </div>
    </section>
  );
}
