export interface Category {
    id: number
    name: string
    slug: string
    description?: string
    postsCount?: number
    createdAt: string
    updatedAt: string
}

export interface CategoryResponse {
    categories: Category[]
    total: number
}