<template>
    <div class="max-w-4xl mx-auto p-6">
        <div class="bg-white rounded-lg shadow-lg p-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-8 text-center">Form Create Post</h1>

            <form 
                @submit.prevent="postActions.submitPost(postForm.formData)" 
                class="space-y-6"
            >
                <!-- Title -->
                <BaseInput
                    id="title"
                    v-model="formData.title"
                    label="Title"
                    placeholder="Enter post title"
                    :required="true"
                    :error="errors.title"
                />

                <!-- Slug -->
                <BaseInput
                    id="slug"
                    v-model="formData.slug"
                    label="Slug"
                    placeholder="Enter post slug"
                    :required="true"
                    :error="errors.slug"
                />

                <!-- Excerpt -->
                <BaseTextarea
                    id="excerpt"
                    v-model="formData.excerpt"
                    label="Excerpt"
                    :rows="3"
                    placeholder="Enter a brief excerpt"
                />

                <!-- Thumbnail -->
                <BaseFileUpload
                    id="thumbnail"
                    label="Thumbnail"
                    accept="image/*"
                    upload-text="Choose an image"
                    hint="PNG, JPG, GIF maximum 10MB"
                    @file-selected="postForm.setThumbnail"
                    @file-removed="() => postForm.setThumbnail(null)"
                />

                <!-- Category -->
                <div>
                    <label for="category" class="block text-sm font-medium text-gray-700 mb-2">
                        Category <span class="text-red-500">*</span>
                    </label>
                    <div class="flex flex-wrap gap-2">
                        <button
                            v-for="category in categories"
                            :key="category.id"
                            @click="postForm.setCategory(category.id)"
                            type="button"
                            class="cursor-pointer px-3 py-1 rounded-full text-sm font-medium transition-colors"
                            :class="formData.category === category.id ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-yellow-400 hover:text-white'"
                            >
                            {{ category.name }}
                        </button>
                    </div>
                </div>

                <!-- Tags -->
                <div>
                    <label for="tags" class="block text-sm font-medium text-gray-700 mb-2">
                        Tags
                    </label>
                    <div class="flex flex-wrap gap-2 mb-3">
                        <span 
                            v-for="(tag, index) in formData.tags"
                                :key="index"
                                class="inline-flex px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                            >
                            {{ tag }}
                            <button 
                                type="button" 
                                class="ml-2 text-blue-500 hover:text-blue-700 cursor-pointer"
                                @click="() => tagManager.removeTag(index)"
                            >
                                &times;
                            </button>
                        </span>
                    </div>
                    <input
                        v-model="tagManager.newTag.value"
                        @keydown.enter.prevent="tagManager.addTag"
                        type="text"
                        placeholder="Add a tag and press enter"
                        class="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    />
                </div>

                <!-- Content -->
                <div>
                    <label for="content" class="block text-sm font-medium text-gray-700 mb-2">
                        Content <span class="text-red-500">*</span>
                    </label>
                    <BaseTextarea
                        id="content"
                        v-model="formData.content"
                        :rows="10"
                        placeholder="Write your post content here..."
                        :required="true"
                        :error="errors.content"
                    />   
                    <p v-if="errors.content" class="mt-1 text-sm text-red-600">{{ errors.content }}</p>
                    <p class="mt-1 text-sm text-gray-500">{{ formData.content.length }} characters</p>
                </div>

                <!-- Status -->
                <div>
                    <label for="status" class="block text-sm font-medium text-gray-700 mb-2">
                        Status <span class="text-red-500">*</span>
                    </label>
                    <div class="flex flex-wrap gap-2 space-x-4">
                        <label class="inline-flex items-center">
                            <input
                            v-model="formData.status"
                            type="radio"
                            value="draft"
                            class="h-4 w-4 text-yellow-600 focus:ring-yellow-500 border-gray-300"
                            />
                            <span class="ml-2 text-sm text-gray-700">Draft</span>
                        </label>
                        <label class="inline-flex items-center">
                            <input
                            v-model="formData.status"
                            type="radio"
                            value="published"
                            class="h-4 w-4 text-yellow-600 focus:ring-yellow-500 border-gray-300"
                            />
                            <span class="ml-2 text-sm text-gray-700">Published</span>
                        </label>
                    </div>
                </div>

                <!-- SEO Settings -->
                <div class="border-t pt-6">
                    <h3 class="text-lg font-medium text-gray-900 mb-4">SEO Settings</h3>
                    <div class="space-y-4">
                        <BaseInput
                            id="metaTitle"
                            v-model="formData.metaTitle"
                            label="Meta Title"
                            placeholder="Enter meta title"
                        />
                        <BaseTextarea
                            id="metaDescription"
                            v-model="formData.metaDescription"
                            label="Meta Description"
                            :rows="3"
                            placeholder="Enter meta description"
                        />
                    </div>
                </div>

                <!-- Actions -->
                <div class="flex justify-between items-center pt-6 border-t">
                    <button
                        type="button"
                        @click="postActions.saveDraft(postForm.formData)"
                        :disabled="isSubmitting"
                        class="cursor-pointer px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Save as Draft
                    </button>
                    <div class="space-x-4">
                        <button
                            type="button"
                            @click="postActions.previewPost(postForm.formData)"
                            :disabled="isSubmitting"
                            class="cursor-pointer px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Preview Post
                        </button>
                        <button
                            type="submit"
                            :disabled="isSubmitting"
                            class="cursor-pointer px-8 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <span v-if="isSubmitting">Submitting...</span>
                            <span v-else>{{ formData.status === 'published' ? 'Publish Post' : 'Save Post' }}</span>
                        </button>
                    </div>
                </div>

            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { watch, onMounted } from 'vue';
import BaseInput from '@/cores/components/BaseInput.vue';
import BaseTextarea from '@/cores/components/BaseTextarea.vue';
import BaseFileUpload from '@/cores/components/BaseFileUpload.vue';
import { usePostForm } from '../composables/usePostForm';
import { useTagManager } from '../composables/useTagManager';
import { usePostActions } from '../composables/usePostActions';
import { useCategoryStore } from '@/cores/stores/useCategoryStore';

const postForm = usePostForm();
const tagManager = useTagManager(postForm.formData.tags);
const postActions = usePostActions();
const categoryStore = useCategoryStore();

watch(() => postForm.formData.title, (newTitle) => {
    postForm.updateSlug(newTitle);
});

onMounted(() => {
    categoryStore.fetchCategories();
});

const { formData, errors, isSubmitting } = postForm;
const { categories } = categoryStore;
</script>