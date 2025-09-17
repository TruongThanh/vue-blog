export const createSlug = (text: string): string => {
  if (!text) return ''; // Return empty string if no text provided
  
  return text
    .normalize('NFD')                    // Decompose characters with accents
    .replace(/[\u0300-\u036f]/g, '')     // Remove accent marks
    .replace(/đ/g, 'd')                  // Replace Vietnamese đ with d
    .replace(/Đ/g, 'D')                  // Replace Vietnamese Đ with D
    .toLowerCase()                       // Convert to lowercase
    .replace(/[^a-z0-9\s-]/g, '')        // Keep only letters, numbers, spaces, hyphens
    .replace(/\s+/g, '-')                // Replace spaces with hyphens
    .replace(/-+/g, '-')                 // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, '');            // Remove hyphens from start and end
};