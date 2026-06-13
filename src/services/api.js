import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:1111/api', // Backend URL
});

// Interceptor to add token to requests
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
