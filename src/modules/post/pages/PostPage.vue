<template>
    <div class="min-h-screen bg-gray-50">
        <!-- Header -->
        <Header />
        
        <!-- Main Content -->
        <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <!-- Loading State -->
            <div v-if="isLoading" class="max-w-4xl mx-auto">
                <div class="animate-pulse">
                    <div class="h-8 bg-gray-300 rounded mb-4 w-3/4"></div>
                    <div class="h-4 bg-gray-300 rounded mb-2 w-1/2"></div>
                    <div class="h-64 bg-gray-300 rounded mb-6"></div>
                    <div class="space-y-3">
                        <div class="h-4 bg-gray-300 rounded"></div>
                        <div class="h-4 bg-gray-300 rounded"></div>
                        <div class="h-4 bg-gray-300 rounded w-3/4"></div>
                    </div>
                </div>
            </div>

            <!-- Post Content -->
            <div v-else-if="post" class="max-w-4xl mx-auto">
                <!-- Breadcrumb -->
                <nav class="mb-6">
                    <ol class="flex items-center space-x-2 text-sm text-gray-500">
                        <li><router-link to="/" class="hover:text-gray-900">Home</router-link></li>
                        <li><span>/</span></li>
                        <li><router-link to="/posts" class="hover:text-gray-900">Posts</router-link></li>
                        <li><span>/</span></li>
                        <li class="text-gray-900">{{ post.title }}</li>
                    </ol>
                </nav>

                <!-- Post Header -->
                <header class="mb-8">
                    <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        {{ post.title }}
                    </h1>
                    
                    <div class="flex flex-wrap items-center gap-4 mb-6">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center">
                                <span class="text-white text-lg font-medium">
                                    {{ getInitials(post.author.name) }}
                                </span>
                            </div>
                            <div class="ml-3">
                                <p class="text-sm font-medium text-gray-900">{{ post.author.name }}</p>
                                <p class="text-sm text-gray-500">{{ formatDate(post.publishedAt) }}</p>
                            </div>
                        </div>
                        
                        <div class="flex items-center space-x-4 text-sm text-gray-500">
                            <span class="flex items-center">
                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                {{ post.readTime }} min read
                            </span>
                            <span class="flex items-center">
                                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                </svg>
                                {{ post.views }} views
                            </span>
                        </div>
                    </div>

                    <!-- Tags -->
                    <div class="flex flex-wrap gap-2 mb-6">
                        <span 
                            v-for="tag in post.tags" 
                            :key="tag"
                            class="inline-block bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
                        >
                            #{{ tag }}
                        </span>
                    </div>

                    <!-- Actions -->
                    <div class="flex items-center justify-between py-4 border-t border-b border-gray-200">
                        <div class="flex items-center space-x-4">
                            <button 
                                @click="toggleLike"
                                :disabled="isLiking"
                                class="flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors"
                                :class="post.isLiked ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
                            >
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                </svg>
                                <span>{{ post.likes }}</span>
                            </button>
                            
                            <button class="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
                                </svg>
                                <span>Share</span>
                            </button>
                        </div>
                        
                        <div class="flex items-center space-x-2">
                            <button class="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </header>

                <!-- Featured Image -->
                <div v-if="post.imageUrl" class="mb-8">
                    <img 
                        :src="post.imageUrl" 
                        :alt="post.title"
                        class="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
                    />
                </div>

                <!-- Post Content -->
                <!-- <article class="prose prose-lg max-w-none mb-12">
                    <div v-html="post.content"></div>
                </article> -->

                <!-- Author Bio -->
                <div class="bg-gray-50 rounded-lg p-6 mb-12">
                    <div class="flex items-start space-x-4">
                        <div class="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center">
                            <span class="text-white text-xl font-medium">
                                {{ getInitials(post.author.name) }}
                            </span>
                        </div>
                        <div class="flex-1">
                            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ post.author.name }}</h3>
                            <p class="text-gray-600 mb-4">
                                {{ post.author.bio || 'Passionate writer sharing thoughts and insights on technology and life.' }}
                            </p>
                            <div class="flex space-x-4">
                                <a href="#" class="text-gray-400 hover:text-gray-600 transition-colors">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                                    </svg>
                                </a>
                                <a href="#" class="text-gray-400 hover:text-gray-600 transition-colors">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Comments Section -->
                <div class="mb-12">
                    <h3 class="text-2xl font-bold text-gray-900 mb-6">Comments ({{ commentsPagination.total }})</h3>
                    
                    <!-- Add Comment Form -->
                    <div v-if="isAuthenticated" class="mb-8">
                        <form @submit.prevent="submitComment" class="bg-white rounded-lg p-6 shadow-sm">
                            <textarea 
                                v-model="newComment"
                                placeholder="Write a comment..."
                                class="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
                                rows="4"
                                required
                            ></textarea>
                            <div class="flex justify-end mt-4">
                                <button 
                                    type="submit"
                                    :disabled="isSubmittingComment"
                                    class="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <span v-if="isSubmittingComment">Posting...</span>
                                    <span v-else>Post Comment</span>
                                </button>
                            </div>
                        </form>
                    </div>

                    <!-- Comments List -->
                    <div class="space-y-6">
                        <div v-for="comment in comments" :key="comment.id" class="bg-white rounded-lg p-6 shadow-sm">
                            <div class="flex items-start space-x-4">
                                <div class="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                                    <span class="text-gray-600 text-sm font-medium">
                                        {{ getInitials(comment.author.name) }}
                                    </span>
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-center justify-between mb-2">
                                        <h4 class="font-medium text-gray-900">{{ comment.author.name }}</h4>
                                        <span class="text-sm text-gray-500">{{ formatDate(comment.createdAt) }}</span>
                                    </div>
                                    <p class="text-gray-700 mb-3">{{ comment.content }}</p>
                                    <div class="flex items-center space-x-4">
                                        <button 
                                            @click="toggleCommentLike(comment.id)"
                                            class="flex items-center space-x-1 text-sm text-gray-500 hover:text-red-600 transition-colors"
                                        >
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                            </svg>
                                            <span>{{ comment.likes }}</span>
                                        </button>
                                        <button class="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                                            Reply
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Load More Comments -->
                    <div v-if="hasMoreComments" class="text-center mt-8">
                        <button 
                            @click="loadMoreComments"
                            :disabled="isLoading"
                            class="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Load More Comments
                        </button>
                    </div>
                </div>

                <!-- Related Posts -->
                <RelatedPosts v-if="relatedPosts.length > 0" :posts="relatedPosts" />
            </div>

            <!-- Error State -->
            <div v-else-if="error" class="text-center py-12">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                </svg>
                <h3 class="mt-2 text-sm font-medium text-gray-900">Post not found</h3>
                <p class="mt-1 text-sm text-gray-500">{{ error }}</p>
                <div class="mt-6">
                    <router-link 
                        to="/posts" 
                        class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-yellow-600 hover:bg-yellow-700"
                    >
                        Back to Posts
                    </router-link>
                </div>
            </div>
        </main>
        
        <!-- Footer -->
        <Footer />
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePostStore } from '../stores/usePostStore'
import { useAuthStore } from '@/modules/auth/stores/useAuthStore'
import Header from '@/cores/components/Header.vue'
import Footer from '@/modules/home/components/Footer.vue'
import RelatedPosts from '../components/RelatedPosts.vue'

const route = useRoute()
const router = useRouter()
const postStore = usePostStore()
const authStore = useAuthStore()

// Reactive data
const newComment = ref('')
const isLiking = ref(false)
const isSubmittingComment = ref(false)

// Computed properties
const post = computed(() => postStore.getCurrentPost)
const comments = computed(() => postStore.getComments)
const relatedPosts = computed(() => postStore.getRelatedPosts)
const commentsPagination = computed(() => postStore.getCommentsPagination)
const isLoading = computed(() => postStore.isLoading)
const error = computed(() => postStore.getError)
const isAuthenticated = computed(() => authStore.isAuthenticated)
const hasMoreComments = computed(() => postStore.hasMoreComments)

// Methods
const toggleLike = async () => {
    if (!post.value || isLiking.value) return
    
    isLiking.value = true
    try {
        if (post.value.isLiked) {
            await postStore.unlikePost(post.value.id)
        } else {
            await postStore.likePost(post.value.id)
        }
    } catch (error) {
        console.error('Failed to toggle like:', error)
    } finally {
        isLiking.value = false
    }
}

const submitComment = async () => {
    if (!post.value || !newComment.value.trim() || isSubmittingComment.value) return
    
    isSubmittingComment.value = true
    try {
        await postStore.addComment(post.value.id, newComment.value.trim())
        newComment.value = ''
    } catch (error) {
        console.error('Failed to submit comment:', error)
    } finally {
        isSubmittingComment.value = false
    }
}

const loadMoreComments = async () => {
    if (!post.value || !hasMoreComments.value) return
    await postStore.fetchPostComments(post.value.id, commentsPagination.value.page + 1)
}

const toggleCommentLike = async (commentId: number) => {
    try {
        const comment = comments.value.find(c => c.id === commentId)
        if (comment?.isLiked) {
            await postStore.unlikeComment(commentId)
        } else {
            await postStore.likeComment(commentId)
        }
    } catch (error) {
        console.error('Failed to toggle comment like:', error)
    }
}

const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    })
}

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
}

// Watch for route changes
watch(() => route.params.slug, async (newSlug) => {
    if (newSlug) {
        postStore.clearCurrentPost()
        await postStore.fetchPostBySlug(newSlug as string)
        if (post.value) {
            await postStore.fetchPostComments(post.value.id)
        }
    }
}, { immediate: true })

// Lifecycle
onMounted(async () => {
    const slug = route.params.slug as string
    if (slug) {
        await postStore.fetchPostBySlug(slug)
        if (post.value) {
            await postStore.fetchPostComments(post.value.id)
        }
    }
})
</script>

<style scoped>

</style>