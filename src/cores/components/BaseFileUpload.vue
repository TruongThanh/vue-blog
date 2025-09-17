<template>
    <div>
        <label v-if="label" class="block text-sm font-medium text-gray-700">
            {{ label }}
        </label>
        <div class="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded transition-colors hover:border-yellow-500">
           <div class="text-center">
                <div v-if="preview">
                    <img :src="preview" alt="File Preview" class="mx-auto h-48 w-auto object-cover rounded" />
                    <button type="button"
                        @click="removeFile"
                        class="mt-2 inline-flex items-center px-2 py-1  text-sm font-medium rounded transition-colors cursor-pointer">
                        <IconRemove class="w-4 h-4 text-red-700 " />
                    </button>
                </div>
                <div v-else>
                    <IconUpload class="mx-auto h-12 w-12 text-gray-400" />
                    <div class="flex text-sm text-gray-600">
                        <label :for="id" class="relative cursor-pointer bg-white rounded-md font-medium text-yellow-600 hover:text-yellow-500">
                            <span>{{ uploadText || 'Upload a file' }}</span>
                            <input
                                :id="id"
                                type="file"
                                :accept="accept"
                                @change="handleFileChange"
                                class="sr-only"
                            />
                        </label>
                        <p class="pl-1">or drag and drop</p>
                    </div>
                    <p v-if="error" class="mt-1 text-sm text-red-600">{{ error }}</p>
                    <p v-if="hint" class="text-xs text-gray-500">{{ hint }}</p>
                </div>
           </div>
        </div>
    </div>

</template>

<script setup lang="ts">
import IconUpload from './icons/IconUpload.vue';
import IconRemove from './icons/IconRemove.vue';
import { ref } from 'vue'

const props = defineProps<{
    id: string
    label?: string
    accept?: string
    uploadText?: string
    error?: string
    hint?: string
}>()
const preview = ref<string | null>(null)

const emit = defineEmits<{
    'file-selected': [file: File]
    'file-removed': []
}>()

const handleFileChange = (event: Event) => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (file) {
        emit('file-selected', file)
        if (file.type.startsWith('image/')) {
            const reader = new FileReader()
            reader.onload = (e) => {
                preview.value = e.target?.result as string
            }
            reader.readAsDataURL(file)
        }
    }
}

const removeFile = () => {
    preview.value = null
    emit('file-removed')
}

</script>