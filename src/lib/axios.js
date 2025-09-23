import axios from 'axios';

// Lấy từ .env hoặc dùng dummy API để test
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://dummyjson.com',
  timeout: 10000,
});

// Request interceptor: gắn token nếu có
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token'); // nếu có auth
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor: xử lý lỗi chung
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // ví dụ: nếu 401 có thể điều hướng đăng nhập
    if (err.response?.status === 401) {
      // localStorage.removeItem('access_token');
      // window.location.assign('/login');
    }
    return Promise.reject(err);
  }
);

export default api;
