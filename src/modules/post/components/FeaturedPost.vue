<template>
    <div class="bg-white rounded-lg shadow-lg overflow-hidden">
        <div class="md:flex">
            <div class="md:w-1/2">
                <img 
                    :src="post.thumbnail || '/api/placeholder/600/400'" 
                    :alt="post.title"
                    class="w-full h-64 md:h-full object-cover"
                />
            </div>
            <div class="md:w-1/2 p-6">
                <div class="flex items-center mb-2">
                    <span class="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">
                        Featured
                    </span>
                    <span class="ml-2 text-sm text-gray-500">{{ formatDate(post.createdAt) }}</span>
                </div>
                <h3 class="text-2xl font-bold text-gray-900 mb-3">
                    <router-link :to="`/post/${post.slug}`" class="hover:text-yellow-600 transition-colors">
                        {{ post.title }}
                    </router-link>
                </h3>
                <p class="text-gray-600 mb-4">{{ post.excerpt }}</p>
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <div class="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                            <span class="text-white text-sm font-medium">
                                {{ post.author.initials }}
                            </span>
                        </div>
                        <div class="ml-3">
                            <p class="text-sm font-medium text-gray-900">{{ post.author.name }}</p>
                            <p class="text-sm text-gray-500">{{ post.readTime }} min read</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-4 text-sm text-gray-500">
                        <span class="flex items-center">
                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                            {{ post.likes }}
                        </span>
                        <span class="flex items-center">
                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                            </svg>
                            {{ post.comments }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { Post } from '../../home/services/postService'

defineProps<{
    post: Post
}>()

const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    })
}


</script>