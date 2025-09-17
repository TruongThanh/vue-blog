import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { PostService } from '../services/PostService'
import type { UIPost, APIPost, Comment, RelatedPost } from '../types/post'
import { mapAPIPostToUIPost } from '../mappers/postMapper'

export const usePostStore = defineStore('post', () => {
  // State
  const currentPost = ref<UIPost | null>(null)
  const posts = ref<UIPost[]>([])
  const comments = ref<Comment[]>([])
  const relatedPosts = ref<RelatedPost[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const meta = ref<any>(null)
  const commentsPagination = ref({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  })

  // Getters
  const getCurrentPost = computed(() => currentPost.value)
  const getPosts = computed(() => posts.value)
  const getComments = computed(() => comments.value)
  const getRelatedPosts = computed(() => relatedPosts.value)
  const getCommentsPagination = computed(() => commentsPagination.value)
  const hasMoreComments = computed(() => 
    commentsPagination.value.page < commentsPagination.value.totalPages
  )
  const hasMorePosts = computed(() => meta.value?.next_page_url !== null)

  // Actions
  const fetchPosts = async (page = 1) => {
    try {
      isLoading.value = true
      const response = await PostService.getPosts(page)

      // Defensive coding: Check if the response and its nested properties exist
      if (response && response.success && response.data && Array.isArray(response.data)) {
        
        const uiPosts = response.data.map(mapAPIPostToUIPost)
        console.log('Fetched posts:', uiPosts)
        
        if (page === 1) {
          posts.value = uiPosts
        } else {
          posts.value.push(...uiPosts)
        }
        
        if (response.meta) {
            meta.value = response.meta
        }

      } else {
        // If the structure is not as expected, log an error.
        // This helps in debugging if the API changes or is inconsistent.
        throw new Error('Failed to fetch posts due to invalid API response.');
      }

    } catch (err: any) {
      error.value = err.message || 'Failed to fetch posts'
      // Avoid logging the error twice if we threw it above
      if (err.message !== 'Failed to fetch posts due to invalid API response.') {
        console.error('Error fetching posts:', err)
      }
    } finally {
      isLoading.value = false
    }
  }

  const fetchPostBySlug = async (slug: string) => {
    isLoading.value = true
    error.value = null
    try {
      const response = await PostService.getPostBySlug(slug)
      currentPost.value = mapAPIPostToUIPost(response.data)
      
      // Fetch related posts
      if (response.data.category) {
        await fetchRelatedPosts(response.data.category.id)
      }
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch post'
      console.error('Error fetching post:', err)
    } finally {
      isLoading.value = false
    }
  }

  const fetchPostComments = async (postId: number, page: number = 1) => {
    try {
      const response = await PostService.getPostComments(postId, page)
      if (page === 1) {
        comments.value = response.data.comments
      } else {
        comments.value.push(...response.data.comments)
      }
      commentsPagination.value = {
        page: response.data.page,
        limit: response.data.limit,
        total: response.data.total,
        totalPages: response.data.totalPages
      }
    } catch (err: any) {
      console.error('Error fetching comments:', err)
    }
  }

  const fetchRelatedPosts = async (categoryId: number) => {
    try {
      const response = await PostService.getRelatedPosts(categoryId)
      relatedPosts.value = response.data
    } catch (err: any) {
      console.error('Error fetching related posts:', err)
    }
  }

  const addComment = async (postId: number, content: string) => {
    try {
      const response = await PostService.addComment(postId, content)
      comments.value.unshift(response.data)
      commentsPagination.value.total += 1
    } catch (err: any) {
      console.error('Error adding comment:', err)
      throw err
    }
  }

  const likePost = async (postId: number) => {
    try {
      await PostService.likePost(postId)
      if (currentPost.value) {
        currentPost.value.isLiked = true
        currentPost.value.likes += 1
      }
    } catch (err: any) {
      console.error('Error liking post:', err)
      throw err
    }
  }

  const unlikePost = async (postId: number) => {
    try {
      await PostService.unlikePost(postId)
      if (currentPost.value) {
        currentPost.value.isLiked = false
        currentPost.value.likes -= 1
      }
    } catch (err: any) {
      console.error('Error unliking post:', err)
      throw err
    }
  }

  const likeComment = async (commentId: number) => {
    try {
      await PostService.likeComment(commentId)
      const comment = comments.value.find(c => c.id === commentId)
      if (comment) {
        comment.isLiked = true
        comment.likes += 1
      }
    } catch (err: any) {
      console.error('Error liking comment:', err)
      throw err
    }
  }

  const unlikeComment = async (commentId: number) => {
    try {
      await PostService.unlikeComment(commentId)
      const comment = comments.value.find(c => c.id === commentId)
      if (comment) {
        comment.isLiked = false
        comment.likes -= 1
      }
    } catch (err: any) {
      console.error('Error unliking comment:', err)
      throw err
    }
  }

  const createPost = async (postData: {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    categories: number[];
    tags: string[];
    status: 'draft' | 'published';
    metaTitle?: string;
    metaDescription?: string;
    featuredImage?: File | null;
  }) => {
    try {
      isLoading.value = true
      const response = await PostService.createPost(postData)
      const newPost = mapAPIPostToUIPost(response.data)
      posts.value.unshift(newPost)
      return newPost
    } catch (err: any) {
      error.value = err.message || 'Failed to create post'
      console.error('Error creating post:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const updatePost = async (postId: number, postData: any) => {
    try {
      isLoading.value = true
      const response = await PostService.updatePost(postId, postData)
      const updatedPost = mapAPIPostToUIPost(response.data)
      
      // Update in posts array
      const index = posts.value.findIndex(p => p.id === postId)
      if (index !== -1) {
        posts.value[index] = updatedPost
      }
      
      // Update current post if it's the same
      if (currentPost.value?.id === postId) {
        currentPost.value = updatedPost
      }
      
      return updatedPost
    } catch (err: any) {
      error.value = err.message || 'Failed to update post'
      console.error('Error updating post:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const deletePost = async (postId: number) => {
    try {
      isLoading.value = true
      await PostService.deletePost(postId)
      
      // Remove from posts array
      posts.value = posts.value.filter(p => p.id !== postId)
      
      // Clear current post if it's the deleted one
      if (currentPost.value?.id === postId) {
        currentPost.value = null
      }
    } catch (err: any) {
      error.value = err.message || 'Failed to delete post'
      console.error('Error deleting post:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const clearCurrentPost = () => {
    currentPost.value = null
    comments.value = []
    relatedPosts.value = []
    commentsPagination.value = {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0
    }
    error.value = null
  }

  return {
    // State
    currentPost,
    posts,
    comments,
    relatedPosts,
    isLoading,
    error,
    meta,
    commentsPagination,
    
    // Getters
    getCurrentPost,
    getPosts,
    getComments,
    getRelatedPosts,
    getCommentsPagination,
    hasMoreComments,
    hasMorePosts,
    
    // Actions
    fetchPosts,
    fetchPostBySlug,
    fetchPostComments,
    fetchRelatedPosts,
    addComment,
    likePost,
    unlikePost,
    likeComment,
    unlikeComment,
    createPost,
    updatePost,
    deletePost,
    clearCurrentPost
  }
})
