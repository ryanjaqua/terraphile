// API Service for communicating with the backend
const API_BASE = import.meta.env.VITE_API_URL || '/api';

// Token management
let authToken = localStorage.getItem('authToken');

export const setAuthToken = (token) => {
  authToken = token;
  if (token) {
    localStorage.setItem('authToken', token);
  } else {
    localStorage.removeItem('authToken');
  }
};

export const getAuthToken = () => authToken;

// Base fetch wrapper
const apiFetch = async (endpoint, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
};

// ============ AUTH ============
export const auth = {
  register: (data) => apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  login: (data) => apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  me: () => apiFetch('/auth/me'),

  logout: () => {
    setAuthToken(null);
    return Promise.resolve();
  }
};

// ============ USERS ============
export const users = {
  getAll: () => apiFetch('/users'),
  
  getById: (id) => apiFetch(`/users/${id}`),
  
  updateProfile: (data) => apiFetch('/users/me', {
    method: 'PATCH',
    body: JSON.stringify(data)
  }),

  setAdmin: (id, isAdmin) => apiFetch(`/users/${id}/admin`, {
    method: 'PATCH',
    body: JSON.stringify({ isAdmin })
  }),

  changePassword: (data) => apiFetch('/users/me/password', {
    method: 'PATCH',
    body: JSON.stringify(data)
  })
};

// ============ COLLECTION ============
export const collection = {
  getAll: () => apiFetch('/collection'),

  add: (data) => apiFetch('/collection', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  update: (id, data) => apiFetch(`/collection/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data)
  }),

  delete: (id) => apiFetch(`/collection/${id}`, {
    method: 'DELETE'
  }),

  addPhoto: (plantId, data) => apiFetch(`/collection/${plantId}/photos`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  deletePhoto: (plantId, photoId) => apiFetch(`/collection/${plantId}/photos/${photoId}`, {
    method: 'DELETE'
  }),

  getStats: () => apiFetch('/collection/stats')
};

// ============ SPECIES ============
export const species = {
  getEdits: () => apiFetch('/species/edits'),

  updateSpecies: (speciesId, data) => apiFetch(`/species/edits/${speciesId}`, {
    method: 'PATCH',
    body: JSON.stringify(data)
  }),

  getCustom: () => apiFetch('/species/custom'),

  addCustom: (data) => apiFetch('/species/custom', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  updateCustom: (id, data) => apiFetch(`/species/custom/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data)
  }),

  deleteCustom: (id) => apiFetch(`/species/custom/${id}`, {
    method: 'DELETE'
  })
};

// ============ IMAGES ============
export const images = {
  getForSpecies: (speciesId) => apiFetch(`/images/species/${speciesId}`),

  getHeroes: () => apiFetch('/images/heroes'),

  getGallery: () => apiFetch('/images/gallery'),

  addHero: (data) => apiFetch('/images/hero', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  addGallery: (data) => apiFetch('/images/gallery', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  delete: (id) => apiFetch(`/images/${id}`, {
    method: 'DELETE'
  })
};

// ============ FEEDBACK ============
export const feedback = {
  getAll: () => apiFetch('/feedback'),

  submit: (data) => apiFetch('/feedback', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  updateStatus: (id, status) => apiFetch(`/feedback/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  }),

  delete: (id) => apiFetch(`/feedback/${id}`, {
    method: 'DELETE'
  })
};

export default {
  auth,
  users,
  collection,
  species,
  images,
  feedback,
  setAuthToken,
  getAuthToken
};
