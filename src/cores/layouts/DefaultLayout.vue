<template>
    <div class="min-h-screen bg-gray-50">
        <Header />
        <main class="py-8">
            <slot />
        </main>
        <Footer />
    </div>
</template>

<script setup lang="ts">
import Header from '@/cores/components/Header.vue'
import Footer from '@/cores/components/Footer.vue'
</script>