<template>
    <div>
        <label v-if="label" :for="id" class="block text-sm font-medium text-gray-700 mb-2">
            {{ label }} <span v-if="required" class="text-red-500">*</span>
        </label>
        <textarea
            :id="id"
            :value="modelValue"
            @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
            :rows="rows || 4"
            :placeholder="placeholder"
            :required="required"
            class="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"  
            :class="{ 'border-red-500': error }"
        ></textarea>
        <p v-if="error" class="mt-1 text-sm text-red-600">{{ error }}</p>
        <p v-if="hint" class="mt-1 text-sm text-gray-500">{{ hint }}</p>    
    </div>
</template>


<script setup lang="ts">
defineProps<{
    id: string
    modelValue: string
    label?: string
    rows?: number
    placeholder?: string
    required?: boolean
    error?: string
    hint?: string
}>()

defineEmits<{
    'update:modelValue': [value: string]
}>()
</script>