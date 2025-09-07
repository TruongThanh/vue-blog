<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-100">
    <diV class="w-full max-w-md p-8 bg-white rounded shadow">
      <h2 class="text-2xl font-bold mb-6 text-center">Login</h2>
      <LoginForm @login-success="onLoginSuccess" />
      <div class="text-center text-sm text-gray-600 mt-4">
        <router-link to="/" class="text-yellow-600 hover:underline">Back to home</router-link>
      </div>
    </diV>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import LoginForm from '../components/LoginForm.vue'
const router = useRouter();
const onLoginSuccess = () => {
  router.push({ name: "Home" });
};
</script>
