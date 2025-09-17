<template>
    <div class="min-h-screen bg-gray-50">
        <DefaultLayout>
            <!-- Main Content -->
            <main>
                <!-- Hero Section -->
                <section class="bg-gradient-to-r from-yellow-400 to-yellow-600 py-16">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 class="text-4xl md:text-6xl font-bold text-white mb-6">
                            Welcome to Vue Blog
                        </h1>
                        <p class="text-xl md:text-2xl text-yellow-100 mb-8 max-w-3xl mx-auto">
                            Discover amazing stories, share your thoughts, and connect with a community of passionate writers and readers.
                        </p>
                        <div class="flex flex-col sm:flex-row gap-4 justify-center">
                            <router-link 
                                to="/posts/create" 
                                class="bg-white text-yellow-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                            >
                                Start Writing
                            </router-link>
                            <router-link 
                                to="/posts" 
                                class="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-yellow-600 transition-colors"
                            >
                                Explore Posts
                            </router-link>
                        </div>
                    </div>
                </section>

                <!-- Posts Section -->
                <PostList />
            </main>
        </DefaultLayout>    
    </div>
</template>

<script setup lang="ts">
import DefaultLayout from '@/cores/layouts/DefaultLayout.vue'
import PostList from '../components/PostList.vue'
</script>