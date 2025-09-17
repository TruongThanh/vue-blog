import { api } from './api'
import type { ApiResponse } from '../types/api'
import type { Category, CategoryResponse } from '../types/category'

export class CategoryService {
    static async getCategories(): Promise<Category[]> {
        const response = await api.get<ApiResponse<CategoryResponse>>('/categories')
        return response.data.categories
    }

    static async getCategoryById(id: number): Promise<Category> {
        const response = await api.get<ApiResponse<Category>>(`/categories/${id}`)
        return response.data
    }

    static async getCategoryBySlug(slug: string): Promise<Category> {
        const response = await api.get<ApiResponse<Category>>(`/categories/slug/${slug}`)
        return response.data
    }
}