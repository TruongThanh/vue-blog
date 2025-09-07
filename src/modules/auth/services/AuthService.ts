import { api } from '@/cores/services/api'
import type { LoginPayload, RegisterPayload, AuthResponse, User } from '../types/auth'
import { ApiResponse } from '@/cores/types/api'

export const AuthService = {
    login(payload: LoginPayload) {
        return api.post<ApiResponse<AuthResponse>>('/login', payload)
    },
    register(payload: RegisterPayload) {
        return api.post<ApiResponse<AuthResponse>>('/register', payload)
    },
    logout() {
        return api.post('/logout', {}, { auth: true })
    },
    me() {
        return api.get<ApiResponse<User>>('/me')
    },
    forgotPassword(email: string) {
        return api.post<ApiResponse<{ message: string }>>('/forgot-password', { email })
    }
}