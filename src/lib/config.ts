const DEFAULT_CDN_URL = 'https://cdn.alexlenk.ru';

export const config = {
  backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL ?? '',
  cdnUrl: process.env.NEXT_PUBLIC_CDN_URL ?? DEFAULT_CDN_URL,
  frontendUrl: process.env.NEXT_PUBLIC_FRONTEND_URL ?? '',
};
