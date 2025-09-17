
// UI Post interface - optimized for frontend display
export interface UIPost {
    id: number
    title: string
    content: string
    slug: string
    excerpt: string
    thumbnail: string
    status: string
    metaTitle?: string
    metaDescription?: string
    publishedAt: string | null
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
    read_time: number
    published_at: string | null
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
