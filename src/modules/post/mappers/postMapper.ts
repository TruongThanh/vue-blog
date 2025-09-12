
import type { APIPost, UIPost } from '../types/post';

export const mapAPIPostToUIPost = (apiPost: APIPost): UIPost => ({
    id: apiPost.id,
    title: apiPost.title,
    slug: apiPost.slug,
    excerpt: apiPost.excerpt,
    thumbnail: apiPost.thumbnail,
    createdAt: apiPost.created_at,
    updatedAt: apiPost.updated_at,
    publishAt: apiPost.published_at,
    readTime: apiPost.read_time ?? 5,
    views: apiPost.views,
    likes: apiPost.likes,
    comments: apiPost.comments,
    author: {
        id: apiPost.author.id,
        name: apiPost.author.name,
        initials: apiPost.author.name
            .split(' ')
            .map((name) => name[0])
            .join('')
            .toUpperCase(),
    },
    category: apiPost.category,
    tags: apiPost.tags,
});
