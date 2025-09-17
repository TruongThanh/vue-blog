import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import LoginPage from '@/modules/auth/pages/LoginPage.vue'
import HomePage from '@/modules/home/pages/HomePage.vue'
import RegisterPage from '@/modules/auth/pages/RegisterPage.vue'
import ForgotPasswordPage from '@/modules/auth/pages/ForgotPasswordPage.vue'
import PostPage from '@/modules/post/pages/PostPage.vue'
import CreatePostPage from '@/modules/post/pages/CreatePostPage.vue'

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
    meta: { guestOnly: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterPage,
    meta: { guestOnly: true }
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: ForgotPasswordPage,
    meta: { guestOnly: true }
  },
  {
    path: '/posts/:slug',
    name: 'Post',
    component: PostPage
  },
  {
    path: '/posts/create',
    name: 'CreatePost',
    component: CreatePostPage,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('token')
  
  // Redirect authenticated users away from auth pages
  if (to.meta.guestOnly && isAuthenticated) {
    next('/')
    return
  }
  
  // Redirect unauthenticated users from protected pages
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
    return
  }
  
  next()
})

export default router