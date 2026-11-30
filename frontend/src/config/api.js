// Central API configuration
// Change this URL when switching between local development and production
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
  || (import.meta.env.DEV ? 'http://localhost:5000' : 'https://school-server-5q8f.vercel.app');

export default API_BASE_URL;
