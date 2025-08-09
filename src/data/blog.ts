import type { Post } from "@/types/blog";

// Temporary stub data source. Replace with real blog data or CMS integration.
const POSTS: Post[] = [];

export function getAllPosts(): Post[] {
    return POSTS;
}

export function getPostsByCategory(category: string): Post[] {
    return getAllPosts().filter(
        (post) => post.metadata.category?.toLowerCase() === category.toLowerCase()
    );
}

export function getPostBySlug(slug: string): Post | undefined {
    return getAllPosts().find((post) => post.slug === slug);
}

export function findNeighbour(
    posts: Post[],
    slug: string
): { previous: Post | null; next: Post | null } {
    const index = posts.findIndex((p) => p.slug === slug);
    if (index === -1) {
        return { previous: null, next: null };
    }

    const previous = index > 0 ? posts[index - 1] : null;
    const next = index < posts.length - 1 ? posts[index + 1] : null;
    return { previous, next };
}


