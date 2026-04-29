const BASE_URL = 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');

const headers = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

// AUTH
export const registerUser = (data: any) =>
  fetch(`${BASE_URL}/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(r => r.json());

export const loginUser = (data: any) =>
  fetch(`${BASE_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(r => r.json());

export const getMe = () =>
  fetch(`${BASE_URL}/auth/me`, { headers: headers() }).then(r => r.json());

// VENDORS
export const getVendors = (category?: string, search?: string) => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (search) params.append('search', search);
  return fetch(`${BASE_URL}/vendors?${params}`).then(r => r.json());
};

// CARBON
export const getActivities = () =>
  fetch(`${BASE_URL}/carbon`, { headers: headers() }).then(r => r.json());

export const addActivity = (data: any) =>
  fetch(`${BASE_URL}/carbon`, { method: 'POST', headers: headers(), body: JSON.stringify(data) }).then(r => r.json());

export const deleteActivity = (id: string) =>
  fetch(`${BASE_URL}/carbon/${id}`, { method: 'DELETE', headers: headers() }).then(r => r.json());