<template>
  <form @submit.prevent="onRegister" class="space-y-6">
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1" for="name">Name</label>
      <input
        v-model="name"
        type="text"
        id="name"
        class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
        required
        autocomplete="name"
      />
    </div>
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
        autocomplete="new-password"
      />
    </div>
    <button
      type="submit"
      class="w-full py-2 px-4 bg-yellow-600 text-white font-semibold rounded hover:bg-yellow-700 transition"
      :disabled="isLoading"
    >
      <span v-if="isLoading">Registering...</span>
      <span v-else>Submit</span>
    </button>
    <div v-if="error" class="text-red-500 text-sm mt-2 text-center">
      {{ error }}
    </div>
  </form>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/useAuthStore'
const name = ref('')
const email = ref('')
const password = ref('')
const auth = useAuthStore()
const isLoading = computed(() => auth.isLoading)
const error = computed(() => auth.getError)
const emit = defineEmits(['register-success'])
const onRegister = async () => {
  try {
    await auth.register({name: name.value, email: email.value, password: password.value })
    if (auth.isAuthenticated) {
        console.log('Registration successful, emitting event')
      emit('register-success')
    }
  } catch (err) {
    console.error('Registration failed:', err)
  }
}
</script>