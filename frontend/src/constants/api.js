// Set VITE_API_BASE_URL when deploying alongside a hosted backend. Without it,
// the Pages demo uses the browser-only fallbacks in the service layer.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";
