import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    try {
      const auth = JSON.parse(localStorage.getItem('mambo5-auth') || '{}');
      if (auth?.state?.token) {
        config.headers.Authorization = 'Bearer ' + auth.state.token;
      }
    } catch {}
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('mambo5-auth');
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  register:       (data: any) => api.post('/auth/register', data),
  login:          (data: any) => api.post('/auth/login', data),
  logout:         () => api.post('/auth/logout'),
  getMe:          () => api.get('/auth/me'),
  updateProfile:  (data: any) => api.put('/auth/profile', data),
  forgotPassword: (email: string) => api.post('/auth/forgot-password', { email }),
  resetPassword:  (data: any) => api.post('/auth/reset-password', data),
  changePassword: (data: any) => api.post('/auth/change-password', data),
  verifyEmail:    (token: string) => api.get('/auth/verify-email/' + token),
};

export const menuApi = {
  getCategories: () => api.get('/menu/categories'),
  getItems:      (params?: any) => api.get('/menu/items', { params }),
  getFeatured:   () => api.get('/menu/featured'),
  getItem:       (id: string) => api.get('/menu/items/' + id),
  search:        (q: string) => api.get('/menu/search', { params: { q } }),
  createItem:    (data: any) => api.post('/menu/items', data),
  updateItem:    (id: string, data: any) => api.put('/menu/items/' + id, data),
  deleteItem:    (id: string) => api.delete('/menu/items/' + id),

  uploadImage: (file: File) => {
    const fd = new FormData();
    fd.append('image', file);
    return api.post('/upload/image', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const orderApi = {
  create:       (data: any) => api.post('/orders', data),
  getOrder:     (id: string) => api.get('/orders/' + id),
  trackOrder:   (orderNumber: string) => api.get('/orders/track/' + orderNumber),
  cancelOrder: (orderNumber: string) => api.patch('/orders/' + orderNumber + '/cancel'),
  getMyOrders:  (params?: any) => api.get('/orders/my-orders', { params }),
  getAll:       (params?: any) => api.get('/orders/admin/all', { params }),
  updateStatus: (id: string, status: string) => api.patch('/orders/' + id + '/status', { status }),
};

export const paymentApi = {
  createIntent: (order_id: string) => api.post('/payments/create-intent', { order_id }),
  getStatus:    (id: string) => api.get('/payments/status/' + id),
};

export const couponApi = {
  validate: (code: string, subtotal: number) => api.post('/coupons/validate', { code, subtotal }),
};

export const reviewApi = {
  getAll:  () => api.get('/reviews'),
  create:  (data: any) => api.post('/reviews', data),
};

export const adminApi = {
  getDashboard:  () => api.get('/admin/dashboard'),
  getUsers:      () => api.get('/admin/users'),
  getOrders:     (params?: any) => api.get('/admin/orders', { params }),
  updateOrder:   (id: string, status: string) => api.patch('/admin/orders/' + id + '/status', { status }),
  getCoupons:    () => api.get('/admin/coupons'),
  createCoupon:  (data: any) => api.post('/admin/coupons', data),
  updateCoupon:  (id: number, data: any) => api.patch('/admin/coupons/' + id, data),
};

export const uploadApi = {
  uploadImage: (file: File) => {
    const fd = new FormData();
    fd.append('image', file);
    return api.post('/upload/image', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
};
// ─── Keep-alive ping to prevent backend sleeping ──────────────────────────
if (typeof window !== 'undefined') {
  const ping = () => api.get('/health').catch(() => {});
  ping();
  setInterval(ping, 4 * 60 * 1000); // every 4 minutes
}
