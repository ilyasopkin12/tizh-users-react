export const API_URL: string =
  import.meta.env.VITE_API_BASE_URL ?? 'http://tasks.tizh.ru';

export const PHOTO_PLACEHOLDER: string = `${API_URL}/images/user-placeholder.png`;

export function getPhotoUrl(photoId: number | null): string {
  if (!photoId) {
    return PHOTO_PLACEHOLDER;
  }
  return `${API_URL}/file/get?id=${photoId}`;
}
