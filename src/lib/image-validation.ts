export const MAX_IMAGE_SIZE_BYTES = 1024 * 1024; // 1MB
export const MAX_PRODUCT_IMAGES = 5;

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ALLOWED_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp"]);

export const IMAGE_ACCEPT =
  ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";

export function isAllowedImageFormat(file: File): boolean {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return ALLOWED_MIME_TYPES.has(file.type) || ALLOWED_EXTENSIONS.has(ext);
}

export function isValidImageSize(file: File): boolean {
  return file.size <= MAX_IMAGE_SIZE_BYTES;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateImageFile(file: File): string | null {
  if (!isAllowedImageFormat(file)) {
    return "Only JPG, PNG and WebP images are allowed.";
  }
  if (!isValidImageSize(file)) {
    return `Image '${file.name}' is too large. Maximum size is 1MB. Please compress the image and try again.`;
  }
  return null;
}

export function validateSettingsImageFile(file: File): string | null {
  if (!isAllowedImageFormat(file)) {
    return "Only JPG, PNG and WebP images are allowed.";
  }
  if (!isValidImageSize(file)) {
    return "Image too large. Maximum size is 1MB.";
  }
  return null;
}
