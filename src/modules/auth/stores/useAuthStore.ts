import { defineStore } from 'pinia';
import { AuthService } from '../services/AuthService';
import type { LoginPayload, RegisterPayload, User } from '../types/auth'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as User | null,
        token: localStorage.getItem('token') || null,
        loading: false,
        error: null as string | null
    }),
    actions: {
        async login(payload: LoginPayload) {  
            this.loading = true;
            this.error = null;
            try {
                const response = await AuthService.login(payload);
                this.user = response.data.user;
                this.token = response.data.token;
                localStorage.setItem('token', response.data.token);
            } catch (error: any) {
                this.error = error.message || 'Login failed';
            } finally {
                this.loading = false;
            }
        },
        async register(payload: RegisterPayload) {
            this.loading = true;    
            this.error = null;
            try {
                const response = await AuthService.register(payload);
                this.user = response.data.user;
                this.token = response.data.token;
                localStorage.setItem('token', response.data.token);
            } catch (error: any) {
                this.error = error.message || 'Registration failed';
            } finally {
                this.loading = false;
            }
        },
        async logout() {
            this.loading = true;
            this.error = null;
            try {
                await AuthService.logout(); 
                this.user = null;
                this.token = null;
                localStorage.removeItem('token');
            } catch (error: any) {
                this.error = error.message || 'Logout failed';
            } finally {
                this.loading = false;
            }   
        },
        async fetchUser() {
            if (!this.token) return;
            this.loading = true;
            this.error = null;
            try {
                const user = await AuthService.me();
                this.user = user;
            } catch (error: any) {
                this.error = error.message || 'Failed to fetch user';
                this.token = null;
            } finally {
                this.loading = false;
            }   
        },
        async forgotPassword(email: string) {
            this.loading = true;
            this.error = null;
            try {
                await AuthService.forgotPassword(email);
            } catch (error: any) {
                this.error = error.message || 'Failed to send reset email';
            } finally {
                this.loading = false;
            }
        }
    },
    getters: {
        isAuthenticated: (state) => !!state.token,
        getUser: (state) => state.user,
        isLoading: (state) => state.loading,
        getError: (state) => state.error
    }
});