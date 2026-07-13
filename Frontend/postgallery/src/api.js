// Talks to the Express backend (app.post('/upload'), app.get('/gallery')).
// In dev, Vite proxies these paths to http://localhost:3000 — see vite.config.js.
// In production, point BASE_URL at wherever the backend is deployed, or leave
// it empty if the frontend is served from the same origin as the API.
const BASE_URL = 'https://classic-photo-journal.onrender.com';

export async function fetchPosts() {
  const res = await fetch(`${BASE_URL}/gallery`);
  if (!res.ok) {
    throw new Error(`Could not load the gallery (${res.status})`);
  }
  const data = await res.json();
  return data.posts ?? [];
}

export async function uploadPost({ file, caption }) {
  const formData = new FormData();
  formData.append('img', file);
  formData.append('caption', caption);

  const res = await fetch(`${BASE_URL}/upload`, {
    method: 'POST',
    body: formData
  });

  if (!res.ok) {
    let message = `Upload failed (${res.status})`;
    try {
      const data = await res.json();
      message = data.message || message;
    } catch {
      // response wasn't JSON — keep the default message
    }
    throw new Error(message);
  }

  const data = await res.json();
  return data.post;
}
