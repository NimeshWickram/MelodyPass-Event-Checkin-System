// src/services/api.js
import axios from 'axios';

// Create an axios instance
const api = axios.create({
  // Use the same API URL as the original frontend
  baseURL: 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token in requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('melodypass_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle unauthorized errors (401)
    if (error.response && error.response.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('melodypass_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Add ticket API functions to match the original frontend
export const ticketAPI = {
  checkIn: (referenceNumber) => {
    return api.post('/tickets/checkin', { referenceNumber });
  },
  
  getAllTickets: () => {
    return api.get('/tickets');
  },
  
  getStats: () => {
    return api.get('/tickets/stats');
  },
  
  getFinanceStats: () => {
    return api.get('/tickets/finance');
  },
};

export default api;