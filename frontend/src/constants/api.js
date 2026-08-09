// Set VITE_API_BASE_URL when deploying alongside a hosted backend. Without it,
// the local app targets the backend server used by the workspace.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8001/api";
