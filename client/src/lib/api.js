const BASE = import.meta.env.VITE_API_URL || '';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    include: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  const body = isJson ? await res.json().catch(() => ({})) : {};

  if (!res.ok) throw new ApiError(body.error || `Erreur ${res.status}`, res.status);
  return body;
}

// Le serveur répond 200 même pour une adresse inconnue : on renvoie le message tel quel.
const rescue = async (path, email) => {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(body.error || `Erreur ${res.status}`, res.status);
  return body;
};

export const api = {
  me: () => request('/api/auth/me'),
  signup: (payload) => request('/api/auth/signup', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  demoLogin: () => request('/api/auth/demo', { method: 'POST' }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  forgotPassword: (email) => rescue('/api/auth/forgot', email),
  resetPassword: (token, password) => request('/api/auth/reset', { method: 'POST', body: JSON.stringify({ token, password }) }),

  collectors: () => request('/api/collectors'),
  collector: (id) => request(`/api/collectors/${id}`),
  createCollector: (payload) => request('/api/collectors', { method: 'POST', body: JSON.stringify(payload) }),
  pay: (id) => request(`/api/collectors/${id}/pay`, { method: 'POST' }),
  demoPay: (id) => request(`/api/collectors/${id}/demo-pay`, { method: 'POST' }),

  photos: (id) => request(`/api/collectors/${id}/photos`),
  addPhoto: (id, payload) => request(`/api/collectors/${id}/photos`, { method: 'POST', body: JSON.stringify(payload) }),
  deletePhoto: (id, photoId) => request(`/api/collectors/${id}/photos/${photoId}`, { method: 'DELETE' }),

  publicAlbum: (slug) => request(`/api/public/${slug}`),
  reconcile: (reference) => request('/api/payments/reconcile', { method: 'POST', body: JSON.stringify({ reference }) }),
};

export const forgotPassword = (email) => rescue('/api/auth/forgot', email);
export const resetPassword = (token, password) =>
  request('/api/auth/reset', { method: 'POST', body: JSON.stringify({ token, password }) });

export const PRICE_FCFA = 5000;
