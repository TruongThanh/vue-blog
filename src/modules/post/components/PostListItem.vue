<template>
    <article class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
        <div class="md:flex">
            <div class="md:w-1/3">
                <img 
                    :src="post.thumbnail || '/api/placeholder/400/250'" 
                    :alt="post.title"
                    class="w-full h-48 md:h-full object-cover"
                />
            </div>
            <div class="md:w-2/3 p-6">
                <div class="flex items-center mb-2">
                    <span class="text-sm text-gray-500">{{ formatDate(post.createdAt) }}</span>
                    <span class="mx-2 text-gray-300">•</span>
                    <span class="text-sm text-gray-500">{{ post.readTime }} min read</span>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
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
                        <span class="ml-3 text-sm font-medium text-gray-900">{{ post.author.name }}</span>
                    </div>
                    <div class="flex items-center space-x-3 text-sm text-gray-500">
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
                <div class="mt-4 flex flex-wrap gap-2">
                    <span 
                        v-for="tag in post.tags.slice(0, 5)" 
                        :key="tag.id"
                        class="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
                    >
                        #{{ tag.name }}
                    </span>
                </div>
            </div>
        </div>
    </article>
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