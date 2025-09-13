import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://api.sports-talent-assessment.com'; // Replace with actual API URL

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired, logout user
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('userData');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
  verifyEmail: (token) => api.post('/auth/verify-email', { token }),
};

// Athlete API
export const athleteAPI = {
  getProfile: () => api.get('/athlete/profile'),
  updateProfile: (profileData) => api.put('/athlete/profile', profileData),
  getTestHistory: () => api.get('/athlete/tests'),
  getLeaderboard: (category) => api.get(`/athlete/leaderboard/${category}`),
  getAchievements: () => api.get('/athlete/achievements'),
};

// Test API
export const testAPI = {
  submitTest: (testData) => api.post('/tests/submit', testData),
  getTestInstructions: (testType) => api.get(`/tests/instructions/${testType}`),
  analyzeVideo: (videoData) => api.post('/tests/analyze-video', videoData),
  getTestResults: (testId) => api.get(`/tests/results/${testId}`),
  getBenchmarks: (ageGroup, gender) => api.get(`/tests/benchmarks/${ageGroup}/${gender}`),
};

// Admin API
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getAthletes: (filters) => api.get('/admin/athletes', { params: filters }),
  getTestSubmissions: (filters) => api.get('/admin/test-submissions', { params: filters }),
  approveTest: (testId, approved) => api.put(`/admin/tests/${testId}/approve`, { approved }),
  getAnalytics: (dateRange) => api.get('/admin/analytics', { params: dateRange }),
  exportData: (format) => api.get(`/admin/export/${format}`),
};

// File Upload API
export const uploadAPI = {
  uploadVideo: (videoData) => {
    const formData = new FormData();
    formData.append('video', {
      uri: videoData.uri,
      type: 'video/mp4',
      name: 'test-video.mp4',
    });
    formData.append('testType', videoData.testType);
    formData.append('metadata', JSON.stringify(videoData.metadata));
    
    return api.post('/upload/video', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  uploadImage: (imageData) => {
    const formData = new FormData();
    formData.append('image', {
      uri: imageData.uri,
      type: 'image/jpeg',
      name: 'profile-image.jpg',
    });
    
    return api.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default api;
