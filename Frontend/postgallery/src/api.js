import axios from 'axios';

// Talks to the Express backend (app.post('/upload'), app.get('/gallery')).
// In dev, Vite proxies these paths to http://localhost:3000 — see vite.config.js.
// In production, point BASE_URL at wherever the backend is deployed, or leave
// it empty if the frontend is served from the same origin as the API.
const BASE_URL = 'https://classic-photo-journal.onrender.com';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000, // 30 second timeout
});

// Response interceptor for handling errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'An error occurred';

    if (error.response) {
      // Server responded with error status
      message = error.response.data?.message || `Error (${error.response.status})`;
    } else if (error.request) {
      // Request made but no response
      message = 'No response from server. Check your connection.';
    } else if (error.message) {
      // Error in request setup
      message = error.message;
    }

    return Promise.reject(new Error(message));
  }
);

export async function fetchPosts() {
  try {
    const { data } = await apiClient.get('/gallery');
    return data.posts ?? [];
  } catch (error) {
    throw new Error(error.message || 'Could not load the gallery');
  }
}

export async function uploadPost({ file, caption }) {
  try {
    const formData = new FormData();
    formData.append('img', file);
    formData.append('caption', caption);

    const { data } = await apiClient.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return data.post;
  } catch (error) {
    throw new Error(error.message || 'The print didn\'t take. Try again.');
  }
}
