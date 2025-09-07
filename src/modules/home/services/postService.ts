import { api } from '@/cores/services/api'
import { APIPost, UIPost, mapAPIPostToUIPost } from '../types/post'

interface APIPostsResponse {
    success: boolean
    message: string
    data: APIPost[]
    meta: {
        current_page: number
        per_page: number
        total: number
        last_page: number
        next_page_url: string | null
        prev_page_url: string | null
    }
}

export interface UIPostsResponse {
    success: boolean
    message: string
    data: UIPost[]
    meta: {
        current_page: number
        per_page: number
        total: number
        last_page: number
        next_page_url: string | null
        prev_page_url: string | null
    }
}

export const postService = {
    async getPosts(page = 1): Promise<UIPostsResponse> {
        const response = await api.get<APIPostsResponse>(`/posts?page=${page}`)
        return {
            ...response,
            data: response.data.map(mapAPIPostToUIPost)
        }
    },

    async getPost(slug: string): Promise<{ success: boolean; data: UIPost }> {
        const response = await api.get<{ success: boolean; data: APIPost }>(`/posts/${slug}`)
        return {
            ...response,
            data: mapAPIPostToUIPost(response.data)
        }
    }
}

export type { UIPost as Post }