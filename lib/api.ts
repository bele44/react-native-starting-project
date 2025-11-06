import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { router } from 'expo-router';
import { tokenService } from './storage';

// API Error Response Interface
export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

// Create axios instance with cookie support
const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable cookies
});

// Track if refresh is in progress
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// ============================================
// REQUEST INTERCEPTOR - Add tokens to requests
// ============================================
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Get access token
    const accessToken = await tokenService.getAccessToken();
    
    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    console.log(`📡 ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// ============================================
// RESPONSE INTERCEPTOR - Handle errors & token refresh
// ============================================
api.interceptors.response.use(
  (response) => {
    console.log(`✅ ${response.status} ${response.config.url}`);
    return response;
  },
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Handle network errors
    if (!error.response) {
      console.error('❌ Network error - no response from server');
      return Promise.reject({
        message: 'Network error. Please check your internet connection.',
        statusCode: 0,
      });
    }

    const status = error.response.status;
    console.error(`❌ ${status} ${originalRequest?.url}`, error.response.data);

    // ============================================
    // 401 UNAUTHORIZED - Token expired or invalid
    // ============================================
    if (status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue the request while refreshing
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(token => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return api(originalRequest);
          })
          .catch(err => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = await tokenService.getRefreshToken();
        
        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        // Call refresh token endpoint
        const response = await axios.post(
          `${api.defaults.baseURL}/auth/refresh`,
          { refreshToken },
          { withCredentials: true }
        );

        const { accessToken, refreshToken: newRefreshToken } = response.data;

        // Save new tokens
        await tokenService.saveTokens(accessToken, newRefreshToken);

        // Update default header
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }

        processQueue(null, accessToken);

        // Retry original request
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        
        // Clear auth data and redirect to login
        await tokenService.clearAll();
        
        // Navigate to login (use setTimeout to avoid navigation during render)
        setTimeout(() => {
          router.replace('/login');
        }, 100);

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // ============================================
    // 412 PRECONDITION FAILED
    // ============================================
    if (status === 412) {
      return Promise.reject({
        message: error.response.data?.message || 'Precondition failed. Please check your request.',
        statusCode: 412,
        errors: error.response.data?.errors,
      });
    }

    // ============================================
    // 416 RANGE NOT SATISFIABLE
    // ============================================
    if (status === 416) {
      return Promise.reject({
        message: error.response.data?.message || 'Requested range not available.',
        statusCode: 416,
      });
    }

    // ============================================
    // 419 AUTHENTICATION TIMEOUT (Session expired)
    // ============================================
    if (status === 419) {
      await tokenService.clearAll();
      
      setTimeout(() => {
        router.replace('/login');
      }, 100);

      return Promise.reject({
        message: 'Session expired. Please login again.',
        statusCode: 419,
      });
    }

    // ============================================
    // 422 UNPROCESSABLE ENTITY (Validation errors)
    // ============================================
    if (status === 422) {
      return Promise.reject({
        message: error.response.data?.message || 'Validation failed',
        statusCode: 422,
        errors: error.response.data?.errors,
      });
    }

    // ============================================
    // 429 TOO MANY REQUESTS
    // ============================================
    if (status === 429) {
      return Promise.reject({
        message: 'Too many requests. Please try again later.',
        statusCode: 429,
      });
    }

    // ============================================
    // 500 INTERNAL SERVER ERROR
    // ============================================
    if (status === 500) {
      return Promise.reject({
        message: 'Server error. Please try again later.',
        statusCode: 500,
      });
    }

    // ============================================
    // 503 SERVICE UNAVAILABLE
    // ============================================
    if (status === 503) {
      return Promise.reject({
        message: 'Service temporarily unavailable. Please try again later.',
        statusCode: 503,
      });
    }

    // Default error handling
    return Promise.reject({
      message: error.response.data?.message || 'An error occurred',
      statusCode: status,
      errors: error.response.data?.errors,
    });
  }
);

export default api;
