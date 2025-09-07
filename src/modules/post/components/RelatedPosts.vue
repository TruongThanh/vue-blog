<template>
    <div class="mt-12">
        <h3 class="text-2xl font-bold text-gray-900 mb-6">Related Posts</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <article 
                v-for="post in posts" 
                :key="post.id"
                class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                @click="navigateToPost(post.slug)"
            >
                <!-- Post Image -->
                <div v-if="post.imageUrl" class="w-full h-48 overflow-hidden">
                    <img 
                        :src="post.imageUrl" 
                        :alt="post.title"
                        class="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                    />
                </div>
                
                <!-- Post Content -->
                <div class="p-6">
                    <!-- Category -->
                    <div v-if="post.category" class="mb-3">
                        <span class="inline-block bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded uppercase tracking-wide">
                            {{ post.category.name }}
                        </span>
                    </div>
                    
                    <!-- Title -->
                    <h4 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                        {{ post.title }}
                    </h4>
                    
                    <!-- Excerpt -->
                    <p class="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                        {{ post.excerpt }}
                    </p>
                    
                    <!-- Meta Info -->
                    <div class="flex items-center justify-between text-sm text-gray-500">
                        <div class="flex items-center gap-2">
                            <div class="w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center">
                                <span class="text-white text-xs font-medium">
                                    {{ getInitials(post.author.name) }}
                                </span>
                            </div>
                            <span>{{ post.author.name }}</span>
                        </div>
                        
                        <div class="flex items-center gap-4">
                            <span class="flex items-center gap-1">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                {{ post.readTime }}m
                            </span>
                            
                            <span class="flex items-center gap-1">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                </svg>
                                {{ post.likes }}
                            </span>
                        </div>
                    </div>
                    
                    <!-- Published Date -->
                    <div class="mt-3 text-xs text-gray-400">
                        {{ formatDate(post.publishedAt) }}
                    </div>
                </div>
            </article>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { RelatedPost } from '../types/post'

interface Props {
    posts: RelatedPost[]
}

defineProps<Props>()

const router = useRouter()

const navigateToPost = (slug: string) => {
    router.push({ name: 'Post', params: { slug } })
}

const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    })
}

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
}
</script>

<style scoped>
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
