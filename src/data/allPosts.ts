import { BlogPost } from "./blogPosts";
import { DE_BLOG_POSTS_1 } from "./deBlogPosts1";

// German blog corpus. The former 200 Dutch sample posts have been removed; the
// blog now ships a focused set of German articles. Add further batches here.
import { KEEP_POST_SLUGS } from "./keepList";
export const ALL_POSTS: BlogPost[] = [...DE_BLOG_POSTS_1].filter((p) => KEEP_POST_SLUGS.has(p.slug)).sort((a, b) =>
  b.dateISO.localeCompare(a.dateISO)
);

export function getPostBySlug(slug: string): BlogPost | undefined {
  return ALL_POSTS.find(p => p.slug === slug);
}
