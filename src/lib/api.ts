const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function request<T = any>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  console.log(`base url = ${BASE_URL}${path}`)
  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

function buildQuery(params: Record<string, string | number | boolean | null | undefined>) {
  const q = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== null && v !== undefined && v !== '') q.set(k, String(v));
  });
  return q.toString() ? `?${q.toString()}` : '';
}

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authApi = {
  login: (email: string, password: string) =>
    request('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  refresh: (refreshToken: string) =>
    request('/api/v1/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    }),
  logout: (token: string) =>
    request('/api/v1/auth/logout', { method: 'POST' }, token),
};

// ── Drugs ─────────────────────────────────────────────────────────────────────
export const drugsApi = {
  getAll: (page = 1, pageSize = 20, categoryId?: number, search?: string) =>
    request(`/api/v1/drugs${buildQuery({ page, pageSize, categoryId, search })}`),
  getById: (id: number) => request(`/api/v1/drugs/${id}`),
  create: (data: unknown, token: string) =>
    request('/api/v1/drugs', { method: 'POST', body: JSON.stringify(data) }, token),
  update: (id: number, data: unknown, token: string) =>
    request(`/api/v1/drugs/${id}`, { method: 'PUT', body: JSON.stringify(data) }, token),
  delete: (id: number, token: string) =>
    request(`/api/v1/drugs/${id}`, { method: 'DELETE' }, token),
  uploadImages: (id: number, formData: FormData, token: string) =>
    fetch(`${BASE_URL}/api/v1/drugs/${id}/images`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    }).then((r) => r.json()),
  deleteImage: (id: number, publicId: string, token: string) =>
    request(
      `/api/v1/drugs/${id}/images/${encodeURIComponent(publicId)}`,
      { method: 'DELETE' },
      token
    ),
};

// ── Lab Tests ─────────────────────────────────────────────────────────────────
export const labApi = {
  getAll: (page = 1, pageSize = 20, categoryId?: number, sampleType?: string, search?: string) =>
    request(`/api/v1/lab-tests${buildQuery({ page, pageSize, categoryId, sampleType, search })}`),
  getById: (id: number) => request(`/api/v1/lab-tests/${id}`),
  create: (data: unknown, token: string) =>
    request('/api/v1/lab-tests', { method: 'POST', body: JSON.stringify(data) }, token),
  update: (id: number, data: unknown, token: string) =>
    request(`/api/v1/lab-tests/${id}`, { method: 'PUT', body: JSON.stringify(data) }, token),
  delete: (id: number, token: string) =>
    request(`/api/v1/lab-tests/${id}`, { method: 'DELETE' }, token),
};

// ── Supermarket ───────────────────────────────────────────────────────────────
export const supermarketApi = {
  getAll: (page = 1, pageSize = 20, categoryId?: number, search?: string) =>
    request(
      `/api/v1/supermarket/products${buildQuery({ page, pageSize, categoryId, search })}`
    ),
  getById: (id: number) => request(`/api/v1/supermarket/products/${id}`),
  create: (data: unknown, token: string) =>
    request(
      '/api/v1/supermarket/products',
      { method: 'POST', body: JSON.stringify(data) },
      token
    ),
  update: (id: number, data: unknown, token: string) =>
    request(
      `/api/v1/supermarket/products/${id}`,
      { method: 'PUT', body: JSON.stringify(data) },
      token
    ),
  delete: (id: number, token: string) =>
    request(`/api/v1/supermarket/products/${id}`, { method: 'DELETE' }, token),
  uploadImages: (id: number, formData: FormData, token: string) =>
    fetch(`${BASE_URL}/api/v1/supermarket/products/${id}/images`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    }).then((r) => r.json()),
  deleteImage: (id: number, publicId: string, token: string) =>
    request(
      `/api/v1/supermarket/products/${id}/images/${encodeURIComponent(publicId)}`,
      { method: 'DELETE' },
      token
    ),
};

// ── Blog ──────────────────────────────────────────────────────────────────────
export const blogsApi = {
  getAll: (page = 1, pageSize = 10, status?: string, token?: string) =>
    request(
      `/api/v1/blogs${buildQuery({ page, pageSize, status })}`,
      {},
      token
    ),
  getById: (id: number) => request(`/api/v1/blogs/${id}`),
  create: (data: unknown, token: string) =>
    request('/api/v1/blogs', { method: 'POST', body: JSON.stringify(data) }, token),
  update: (id: number, data: unknown, token: string) =>
    request(`/api/v1/blogs/${id}`, { method: 'PUT', body: JSON.stringify(data) }, token),
  delete: (id: number, token: string) =>
    request(`/api/v1/blogs/${id}`, { method: 'DELETE' }, token),
  publish: (id: number, token: string) =>
    request(`/api/v1/blogs/${id}/publish`, { method: 'PATCH' }, token),
  unpublish: (id: number, token: string) =>
    request(`/api/v1/blogs/${id}/unpublish`, { method: 'PATCH' }, token),
  uploadImages: (id: number, formData: FormData, token: string) =>
    fetch(`${BASE_URL}/api/v1/blogs/${id}/images`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    }).then((r) => r.json()),
  deleteImage: (id: number, publicId: string, token: string) =>
    request(
      `/api/v1/blogs/${id}/images/${encodeURIComponent(publicId)}`,
      { method: 'DELETE' },
      token
    ),
};

// ── Categories ────────────────────────────────────────────────────────────────
export const categoriesApi = {
  getAll: (type: 'Drug' | 'Lab' | 'Supermarket') =>
    request(`/api/v1/categories?type=${type}`),
  create: (data: unknown, token: string) =>
    request('/api/v1/categories', { method: 'POST', body: JSON.stringify(data) }, token),
  update: (id: number, data: unknown, token: string) =>
    request(`/api/v1/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }, token),
  delete: (id: number, token: string) =>
    request(`/api/v1/categories/${id}`, { method: 'DELETE' }, token),
};

// ── Store Info ────────────────────────────────────────────────────────────────
export const storeApi = {
  get: () => request('/api/v1/store-info'),
  upsert: (data: unknown, token: string) =>
    request('/api/v1/store-info', { method: 'PUT', body: JSON.stringify(data) }, token),
};

// ── Admin ─────────────────────────────────────────────────────────────────────
export const adminApi = {
  getProfile: (token: string) => request('/api/v1/admin/profile', {}, token),
  updateEmail: (data: unknown, token: string) =>
    request('/api/v1/admin/email', { method: 'PUT', body: JSON.stringify(data) }, token),
  updatePassword: (data: unknown, token: string) =>
    request('/api/v1/admin/password', { method: 'PUT', body: JSON.stringify(data) }, token),
  updateProfileImage: (formData: FormData, token: string) =>
    fetch(`${BASE_URL}/api/v1/admin/profile-image`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    }).then((r) => r.json()),
};
