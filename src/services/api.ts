const apiBaseUrl = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8001').replace(/\/+$/, '');

export const apiUrl = (path: string) => `${apiBaseUrl}/${path.replace(/^\/+/, '')}`;
