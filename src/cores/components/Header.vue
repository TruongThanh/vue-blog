<template>
    <header class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <!-- Logo -->
                <div class="flex-shrink-0">
                    <router-link to="/" class="flex items-center">
                        <img class="h-8 w-8" src="@/assets/icons/logo.svg" alt="Blog Logo" />
                        <span class="ml-2 text-xl font-bold text-gray-900">Vue Blog</span>
                    </router-link>
                </div>

                <!-- Navigation -->
                <nav class="hidden md:flex space-x-8">
                    <router-link 
                        to="/" 
                        class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                        :class="{ 'text-gray-900 bg-gray-100': $route.name === 'Home' }"
                    >
                        Home
                    </router-link>
                    <router-link 
                        to="/posts" 
                        class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                        :class="{ 'text-gray-900 bg-gray-100': $route.name === 'PostList' }"
                    >
                        Posts
                    </router-link>
                    <a href="#" class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                        Categories
                    </a>
                    <a href="#" class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                        About
                    </a>
                    <a href="#" class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                        Contact
                    </a>
                </nav>

                <!-- User Menu -->
                <div class="flex items-center space-x-4">
                    <!-- Search -->
                    <div class="hidden sm:block">
                        <div class="relative">
                            <input 
                                type="text" 
                                placeholder="Search posts..."
                                class="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                            />
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <!-- Auth Buttons -->
                    <div v-if="!isAuthenticated" class="flex space-x-2">
                        <router-link 
                            to="/login" 
                            class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            Login
                        </router-link>
                        <router-link 
                            to="/register" 
                            class="bg-yellow-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-yellow-700 transition-colors"
                        >
                            Sign Up
                        </router-link>
                    </div>

                    <!-- User Dropdown -->
                    <div v-else class="relative">
                        <button 
                            @click="toggleDropdown"
                            class="flex items-center space-x-2 text-gray-700 hover:text-gray-900 focus:outline-none"
                        >
                            <div class="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                                <span class="text-white text-sm font-medium">
                                    {{ userInitials }}
                                </span>
                            </div>
                            <span class="text-sm font-medium">{{ user?.name }}</span>
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>

                        <!-- Dropdown Menu -->
                        <div v-if="showDropdown" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Dashboard</a>
                            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</a>
                            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</a>
                            <hr class="my-1">
                            <button 
                                @click="handleLogout"
                                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                Sign out
                            </button>
                        </div>
                    </div>

                    <!-- Mobile menu button -->
                    <button 
                        @click="toggleMobileMenu"
                        class="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                    >
                        <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile Navigation -->
            <div v-if="showMobileMenu" class="md:hidden">
                <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
                    <router-link to="/" class="block px-3 py-2 rounded-md text-base font-medium text-gray-500 hover:text-gray-900">Home</router-link>
                    <router-link to="/posts" class="block px-3 py-2 rounded-md text-base font-medium text-gray-500 hover:text-gray-900">Posts</router-link>
                    <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-500 hover:text-gray-900">Categories</a>
                    <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-500 hover:text-gray-900">About</a>
                    <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-500 hover:text-gray-900">Contact</a>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/modules/auth/stores/useAuthStore'

const router = useRouter()
const auth = useAuthStore()

const showDropdown = ref(false)
const showMobileMenu = ref(false)

const isAuthenticated = computed(() => auth.isAuthenticated)
const user = computed(() => auth.getUser)
const userInitials = computed(() => {
    if (!user.value?.name) return 'N/A'
    return user.value.name.split(' ').map(n => n[0]).join('').toUpperCase()
})

const toggleDropdown = () => {
    showDropdown.value = !showDropdown.value
    showMobileMenu.value = false
}

const toggleMobileMenu = () => {
    showMobileMenu.value = !showMobileMenu.value
    showDropdown.value = false
}

const handleLogout = async () => {
    await auth.logout()
    showDropdown.value = false
    router.push({ name: 'Login' })
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!(e.target as Element).closest('.relative')) {
        showDropdown.value = false
    }
})
</script>
