import { ref } from 'vue';

export function useTagManager(tags: string[]) {
  const newTag = ref('');

  const addTag = () => {
    const tag = newTag.value.trim();
    if (tag && !tags.includes(tag)) {
      tags.push(tag);
    }
    newTag.value = '';
  };

  const removeTag = (index: number) => {
    tags.splice(index, 1);
  };

  return {
    newTag,
    addTag,
    removeTag
  };
}