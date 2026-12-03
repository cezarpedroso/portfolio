export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
  tags: string[];
};

const postsUrl = `${import.meta.env.BASE_URL}posts.json`;

export async function loadBlogPosts(signal?: AbortSignal): Promise<BlogPost[]> {
  const response = await fetch(postsUrl, { cache: "no-store", signal });
  if (!response.ok) {
    throw new Error("The blog archive could not be loaded.");
  }

  const posts = (await response.json()) as BlogPost[];
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatBlogDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
