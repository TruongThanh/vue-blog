
// UI Post interface - optimized for frontend display
export interface UIPost {
    id: number
    title: string
    slug: string
    excerpt: string
    thumbnail: string
    publishAt: string | null
    readTime: number
    views: number
    likes: number
    isLiked?: boolean
    comments: number
    author: {
        id: number
        name: string
        initials: string
    }
    category: {
        id: number
        name: string
        slug: string
    }
    tags: Array<{
        id: number
        name: string
        slug: string
    }>
    createdAt: string
    updatedAt: string
}

export interface APIPost {
    id: number
    title: string
    slug: string
    excerpt: string
    content: string
    thumbnail: string
    status: string
    views: number
    likes: number
    comments: number
    readTime: number
    publish_at: string | null
    author: {
        id: number
        name: string
        email: string
    }
    category: {
        id: number
        name: string
        slug: string
    }
    tags: Array<{
        id: number
        name: string
        slug: string
    }>
    created_at: string
    updated_at: string
}

// export interface PostsResponse {
//     success: boolean
//     message: string
//     data: Post[]
//     meta: {
//         current_page: number
//         per_page: number
//         total: number
//         last_page: number
//         next_page_url: string | null
//         prev_page_url: string | null
//     }
// }

export interface PostListResponse {
    posts: Post[]
    total: number
    page: number
    limit: number
    totalPages: number
}

export interface Comment {
    id: number
    content: string
    author: {
        id: number
        name: string
        avatar?: string
    }
    createdAt: string
    updatedAt: string
    likes: number
    isLiked?: boolean
    replies?: Comment[]
}

export interface RelatedPost {
    id: number
    title: string
    slug: string
    imageUrl?: string
    publishedAt: string
    readTime: number
    author: {
        name: string
    }
}


export const mapAPIPostToUIPost = (apiPost: APIPost): UIPost => ({
    id: apiPost.id,
    title: apiPost.title,
    slug: apiPost.slug,
    excerpt: apiPost.excerpt,
    thumbnail: apiPost.thumbnail,
    createdAt: apiPost.created_at,
    updatedAt: apiPost.updated_at,
    publishAt: apiPost.publish_at,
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
