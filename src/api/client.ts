import axios, { AxiosError } from 'axios';
import { TED_API_BASE_URL } from '../utils/constants';
import type { ApiError } from './types';

// Create axios instance with default config
export const apiClient = axios.create({
  baseURL: TED_API_BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const apiError: ApiError = {
      message: 'An unexpected error occurred',
      status: error.response?.status,
    };

    if (error.response) {
      // Server responded with error status
      const data = error.response.data as any;

      switch (error.response.status) {
        case 400:
          apiError.message = data?.message || 'Invalid request. Please check your search parameters.';
          apiError.code = 'BAD_REQUEST';
          break;
        case 404:
          apiError.message = 'The requested resource was not found.';
          apiError.code = 'NOT_FOUND';
          break;
        case 429:
          apiError.message = 'Too many requests. Please try again later.';
          apiError.code = 'RATE_LIMIT';
          break;
        case 500:
        case 502:
        case 503:
          apiError.message = 'Server error. Please try again later.';
          apiError.code = 'SERVER_ERROR';
          break;
        default:
          apiError.message = data?.message || 'An error occurred while processing your request.';
      }
    } else if (error.request) {
      // Request was made but no response received
      apiError.message = 'Network error. Please check your connection and try again.';
      apiError.code = 'NETWORK_ERROR';
    }

    return Promise.reject(apiError);
  }
);

export default apiClient;
