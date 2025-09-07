import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import LoginPage from '@/modules/auth/pages/LoginPage.vue'
import HomePage from '@/modules/home/pages/HomePage.vue'
import RegisterPage from '@/modules/auth/pages/RegisterPage.vue'
import ForgotPasswordPage from '@/modules/auth/pages/ForgotPasswordPage.vue'
import PostPage from '@/modules/post/pages/PostPage.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginPage,
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterPage
    
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: ForgotPasswordPage
  },
  {
    path: '/posts',
    name: 'Post',
    component: PostPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router