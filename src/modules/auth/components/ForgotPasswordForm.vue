<template>
    <form @submit.prevent="onForgotPassword" class="space-y-4">
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1" for="email">Email</label>
            <input
                v-model="email"
                type="email"
                id="email"
                class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
                autocomplete="email"
            />
        </div>
        <button
            type="submit"
            class="w-full py-2 px-4 bg-yellow-600 text-white font-semibold rounded hover:bg-yellow-700 transition"
            :disabled="isLoading"
        >
            <span v-if="isLoading">Sending reset email...</span>
            <span v-else>Submit</span>
        </button> 
        <div v-if="error" class="text-red-500 text-sm mt-2 text-center">
            {{ error }}
        </div>
        <div class="text-center text-sm text-gray-600 mt-4">
            <a href="/login" class="text-yellow-600 hover:underline">Back to login</a>
        </div>
    </form>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/useAuthStore'
const email = ref('')
const auth = useAuthStore()
const isLoading = computed(() => auth.isLoading)
const error = computed(() => auth.getError)
const emit = defineEmits(['forgot-password-success'])
const onForgotPassword = async () => {
    try {
        await auth.forgotPassword(email.value)
        emit('forgot-password-success')
    } catch (error) {
        console.error('Error sending reset email:', error)
    }
}
</script>