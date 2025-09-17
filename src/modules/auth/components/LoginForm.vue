<template>
  <form @submit.prevent="onLogin" class="space-y-4">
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
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1" for="password">Password</label>
      <input
        v-model="password"
        type="password"
        id="password"
        class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
        required
        autocomplete="current-password"
      />
    </div>
    <button
      type="submit"
      class="w-full py-2 px-4 bg-yellow-600 text-white font-semibold rounded hover:bg-yellow-700 transition"
      :disabled="isLoading"
    >
      <span v-if="isLoading">Logging in...</span>
      <span v-else>Submit</span>
    </button>
    <div v-if="error" class="text-red-500 text-sm mt-2 text-center">
      {{ error }}
    </div>
    <div>
      <a href="/forgot-password" class="text-yellow-600 hover:underline">Forgot password?</a>
    </div>
    <div class="text-center text-sm text-gray-600 mt-4">
      Don't have an account?
      <a href="/register" class="text-yellow-600 hover:underline">Register here</a>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/useAuthStore'

const email = ref('')
const password = ref('')
const auth = useAuthStore()

const isLoading = computed(() => auth.isLoading)
const error = computed(() => auth.getError)

const emit = defineEmits(['login-success'])

const onLogin = async () => {

  try {
    await auth.login({ email: email.value, password: password.value })
    if (auth.isAuthenticated) {
      emit('login-success')
    }
  } catch (e) {
    console.error('Error clearing previous error:', e)
  } 
}
</script>