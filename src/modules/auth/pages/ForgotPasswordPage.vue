<template>
    <div class="flex min-h-screen items-center justify-center bg-gray-100">
        <div class="w-full max-w-md p-8 bg-white rounded shadow">
            <h2 class="text-2xl font-bold mb-6 text-center">Forgot Password</h2>
            <ForgotPasswordForm @forgot-password-success="onForgotPasswordSuccess" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import ForgotPasswordForm from '../components/ForgotPasswordForm.vue'

const router = useRouter()

const onForgotPasswordSuccess = () => {
    router.push({ name: 'Login' })
}
</script>