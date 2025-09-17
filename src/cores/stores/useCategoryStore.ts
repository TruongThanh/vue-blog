import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { CategoryService } from '../services/CategoryService'
import type { Category } from '../types/category'

export const useCategoryStore = defineStore('category', () => {
    const categories = ref<Category[]>([])
    const isLoading = ref(false)
    const error = ref<string | null>(null)

    const getCategories = computed(() => categories.value)
    
    const getCategoryById = computed(() => {
        return (id: number) => categories.value.find(cat => cat.id === id)
    })

    const getCategoryBySlug = computed(() => {
        return (slug: string) => categories.value.find(cat => cat.slug === slug)
    })

    const fetchCategories = async () => {
        if (categories.value.length > 0) return // Cache check
        
        isLoading.value = true
        error.value = null
        
        try {
            categories.value = await CategoryService.getCategories()
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Failed to fetch categories'
        } finally {
            isLoading.value = false
        }
    }

    return {
        categories: getCategories,
        isLoading: computed(() => isLoading.value),
        error: computed(() => error.value),
        getCategoryById,
        getCategoryBySlug,
        fetchCategories
    }
})