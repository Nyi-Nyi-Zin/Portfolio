import posts from "@/content/facebook-posts.json";
import journalPosts from "@/content/journal-posts.json";
import type { SerializedBlogPost } from "@/types/blogs";

// Published educational articles from Cloud Nine Innovations, with English translations.
export const defaultBlogPosts = [...journalPosts, ...posts] as SerializedBlogPost[];

const legacyBlogImages = new Map([
  ["javascript-event-loop", ["/blog/facebook/javascript-event-loop.webp"]],
  ["server-types-and-infrastructure", ["/blog/server-rack-banner.webp"]],
  [
    "data-analysis-workflow",
    [
      "/blog/data-analysis-workflow.webp",
      "/blog/data-analysis-workflow-v2.webp",
      "/blog/data-analysis-workflow-banner.webp",
    ],
  ],
]);

export function resolveBlogImage(id: string, image: string): string {
  if (legacyBlogImages.get(id)?.includes(image)) {
    return defaultBlogPosts.find((post) => post.id === id)?.image ?? image;
  }

  return image;
}
