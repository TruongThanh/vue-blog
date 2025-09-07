import { api } from '@/cores/services/api'
import type { APIPost, PostListResponse, Comment, RelatedPost } from '../types/post'
import { ApiResponse } from '@/cores/types/api'

export const PostService = {
    // Get all posts with pagination
    getPosts(page: number = 1, limit: number = 10, category?: string, search?: string) {
        const params = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString(),
            ...(category && { category }),
            ...(search && { search })
        })
        
        return api.get<ApiResponse<PostListResponse>>(`/posts?${params}`)
    },

    // Get single post by slug
    getPostBySlug(slug: string) {
        return api.get<ApiResponse<APIPost>>(`/posts/${slug}`)
    },

    // Get featured posts
    getFeaturedPosts(limit: number = 3) {
        return api.get<ApiResponse<APIPost[]>>(`/posts/featured?limit=${limit}`)
    },

    // Get posts by category
    getPostsByCategory(category: string, page: number = 1, limit: number = 10) {
        return api.get<ApiResponse<PostListResponse>>(`/posts/category/${category}?page=${page}&limit=${limit}`)
    },

    // Search posts
    searchPosts(query: string, page: number = 1, limit: number = 10) {
        return api.get<ApiResponse<PostListResponse>>(`/posts/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`)
    },

    // Get popular posts
    getPopularPosts(limit: number = 5) {
        return api.get<ApiResponse<APIPost[]>>(`/posts/popular?limit=${limit}`)
    },

    // Get recent posts
    getRecentPosts(limit: number = 5) {
        return api.get<ApiResponse<APIPost[]>>(`/posts/recent?limit=${limit}`)
    },

    // Get related posts
    getRelatedPosts(postId: number, limit: number = 4) {
        return api.get<ApiResponse<RelatedPost[]>>(`/posts/${postId}/related?limit=${limit}`)
    },

    // Like a post
    likePost(postId: number) {
        return api.post<ApiResponse<{ liked: boolean; likes: number }>>(`/posts/${postId}/like`, {}, { auth: true })
    },

    // Unlike a post
    unlikePost(postId: number) {
        return api.delete<ApiResponse<{ liked: boolean; likes: number }>>(`/posts/${postId}/like`, { auth: true })
    },

    // Get post comments
    getPostComments(postId: number, page: number = 1, limit: number = 10) {
        return api.get<ApiResponse<{
            limit: number;
            comments: Comment[];
            total: number;
            page: number;
            totalPages: number;
        }>>(`/posts/${postId}/comments?page=${page}&limit=${limit}`)
    },

    // Add comment to post
    addComment(postId: number, content: string) {
        return api.post<ApiResponse<Comment>>(`/posts/${postId}/comments`, { content }, { auth: true })
    },

    // Like a comment
    likeComment(commentId: number) {
        return api.post<ApiResponse<{ liked: boolean; likes: number }>>(`/comments/${commentId}/like`, {}, { auth: true })
    },

    // Unlike a comment
    unlikeComment(commentId: number) {
        return api.delete<ApiResponse<{ liked: boolean; likes: number }>>(`/comments/${commentId}/like`, { auth: true })
    },

    // Get post categories
    getCategories() {
        return api.get<ApiResponse<{ name: string; slug: string; count: number }[]>>('/posts/categories')
    },

    // Increment post views
    incrementViews(postId: number) {
        return api.post<ApiResponse<{ views: number }>>(`/posts/${postId}/views`)
    }
}
