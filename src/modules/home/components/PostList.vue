<template>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Featured Post -->
        <div v-if="featuredPost" class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Featured Post</h2>
            <FeaturedPost :post="featuredPost" />
        </div>

        <!-- Posts Grid -->
        <div class="mb-8">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-900">Latest Posts</h2>
                <div class="flex space-x-2">
                    <button 
                        @click="setView('grid')"
                        :class="[
                            'p-2 rounded-md transition-colors',
                            view === 'grid' ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                        ]"
                    >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                        </svg>
                    </button>
                    <button 
                        @click="setView('list')"
                        :class="[
                            'p-2 rounded-md transition-colors',
                            view === 'list' ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                        ]"
                    >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Loading State -->
            <div v-if="postStore.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div v-for="n in 6" :key="n" class="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                    <div class="h-48 bg-gray-300"></div>
                    <div class="p-6">
                        <div class="h-4 bg-gray-300 rounded mb-2"></div>
                        <div class="h-4 bg-gray-300 rounded mb-4 w-3/4"></div>
                        <div class="h-3 bg-gray-300 rounded mb-2"></div>
                        <div class="h-3 bg-gray-300 rounded w-1/2"></div>
                    </div>
                </div>
            </div>

            <!-- Grid View -->
            <div v-else-if="view === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <PostCard 
                    v-for="post in postStore.getPosts" 
                    :key="post.id"
                    :post="post"
                />
            </div>

            <!-- List View -->
            <div v-else class="space-y-6">
                <PostListItem 
                    v-for="post in postStore.getPosts" 
                    :key="post.id"
                    :post="post"
                />
            </div>

            <!-- Load More Button -->
            <div v-if="postStore.hasMorePosts" class="text-center mt-8">
                <button 
                    @click="loadMore"
                    :disabled="postStore.isLoading"
                    class="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <span v-if="postStore.isLoading">Loading...</span>
                    <span v-else>Load More Posts</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePostStore } from '@/modules/post/stores/usePostStore'
import PostCard from '@/modules/post/components/PostCard.vue'
import PostListItem from '@/modules/post/components/PostListItem.vue'
import FeaturedPost from '@/modules/post/components/FeaturedPost.vue'

const postStore = usePostStore()
const view = ref<'grid' | 'list'>('grid')
const currentPage = ref(1)

const featuredPost = computed(() => postStore.getPosts.length > 0 ? postStore.getPosts[0] : null)

const loadMore = () => {
    if (postStore.hasMorePosts && !postStore.isLoading) {
        postStore.fetchPosts(currentPage.value + 1)
        currentPage.value += 1
    }
}

const setView = (newView: 'grid' | 'list') => {
    view.value = newView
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

onMounted(() => {
    postStore.fetchPosts()
})
</script>
