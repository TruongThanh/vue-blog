import { reactive, ref } from 'vue';
import { createSlug } from '@/cores/utils/slug';

export interface PostFormData {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: number;
  tags: string[];
  status: 'draft' | 'published';
  metaTitle: string;
  metaDescription: string;
  thumbnail: File | null;
}

export function usePostForm() {
  const formData = reactive<PostFormData>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 0,
    tags: [],
    status: 'draft',
    metaTitle: '',
    metaDescription: '',
    thumbnail: null
  });

  const errors = ref<Record<string, string>>({});
  const isSubmitting = ref(false);

  const updateSlug = (title: string) => {
    formData.slug = createSlug(title);
  };

  const setThumbnail = (file: File | null) => {
    formData.thumbnail = file;
  };

  const setCategory = (categoryId: number) => {
    formData.category = categoryId;
  };

  const setStatus = (status: 'draft' | 'published') => {
    formData.status = status;
  };

  return {
    formData,
    errors,
    isSubmitting,
    updateSlug,
    setThumbnail,
    setCategory,
    setStatus
  };
}