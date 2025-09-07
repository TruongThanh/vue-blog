<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8 bg-white p-8 rounded shadow">
            <div>
                <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">Create your account</h2>
                <p class="mt-2 text-center text-sm text-gray-600">
                    Or
                    <a href="/login" class="font-medium text-yellow-600 hover:text-yellow-500">log in to your account</a>
                </p>
            </div>
            <RegisterForm @register-success="onRegisterSuccess" />
            <div class="text-center text-sm text-gray-600 mt-4">
                <router-link to="/" class="text-yellow-600 hover:underline">Back to home</router-link>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import RegisterForm from '../components/RegisterForm.vue'
const router = useRouter()
const onRegisterSuccess = () => {
    router.push({name: "Home"})
}
</script>