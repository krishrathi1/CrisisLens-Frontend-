import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Configure axios with interceptors
const authApiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Add token to requests automatically
authApiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
authApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Types
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin' | 'moderator';
  isVerified: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthError {
  success: false;
  message: string;
  retryAfter?: number;
}

export class AuthApiService {
  // Sign up new user
  static async signup(data: SignupData): Promise<AuthResponse> {
    try {
      const response = await authApiClient.post('/auth/signup', data);
      
      // Store token and user data
      if (response.data.success && response.data.data.token) {
        localStorage.setItem('auth_token', response.data.data.token);
        localStorage.setItem('user_data', JSON.stringify(response.data.data.user));
      }
      
      return response.data;
    } catch (error: any) {
      console.error('Signup error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Network error during signup' 
      };
    }
  }

  // Log in user
  static async login(data: LoginData): Promise<AuthResponse> {
    try {
      const response = await authApiClient.post('/auth/login', data);
      
      // Store token and user data
      if (response.data.success && response.data.data.token) {
        localStorage.setItem('auth_token', response.data.data.token);
        localStorage.setItem('user_data', JSON.stringify(response.data.data.user));
      }
      
      return response.data;
    } catch (error: any) {
      console.error('Login error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Network error during login' 
      };
    }
  }

  // Get current user profile
  static async getCurrentUser(): Promise<{ success: boolean; data: { user: User } }> {
    try {
      const response = await authApiClient.get('/auth/me');
      
      // Update stored user data
      if (response.data.success && response.data.data.user) {
        localStorage.setItem('user_data', JSON.stringify(response.data.data.user));
      }
      
      return response.data;
    } catch (error: any) {
      console.error('Get current user error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Failed to get user profile' 
      };
    }
  }

  // Log out user
  static async logout(): Promise<{ success: boolean; message: string }> {
    try {
      const response = await authApiClient.post('/auth/logout');
      
      // Clear stored data
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      
      return response.data;
    } catch (error: any) {
      // Clear local data even if server request fails
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      
      console.error('Logout error:', error);
      return { success: true, message: 'Logged out locally' };
    }
  }

  // Verify email
  static async verifyEmail(token: string): Promise<{ success: boolean; message: string; data?: { user: User } }> {
    try {
      const response = await authApiClient.post('/auth/verify-email', { token });
      
      // Update stored user data if verification successful
      if (response.data.success && response.data.data?.user) {
        localStorage.setItem('user_data', JSON.stringify(response.data.data.user));
      }
      
      return response.data;
    } catch (error: any) {
      console.error('Email verification error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Failed to verify email' 
      };
    }
  }

  // Request password reset
  static async forgotPassword(email: string): Promise<{ success: boolean; message: string; resetToken?: string }> {
    try {
      const response = await authApiClient.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error: any) {
      console.error('Forgot password error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Failed to request password reset' 
      };
    }
  }

  // Reset password
  static async resetPassword(token: string, newPassword: string, confirmPassword: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await authApiClient.post('/auth/reset-password', { 
        token, 
        newPassword, 
        confirmPassword 
      });
      return response.data;
    } catch (error: any) {
      console.error('Reset password error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Failed to reset password' 
      };
    }
  }

  // Check if user is logged in
  static isLoggedIn(): boolean {
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    return !!(token && userData);
  }

  // Get stored user data
  static getStoredUser(): User | null {
    try {
      const userData = localStorage.getItem('user_data');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error parsing stored user data:', error);
      return null;
    }
  }

  // Get stored token
  static getStoredToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  // Clear all auth data
  static clearAuthData(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
  }
}

export default AuthApiService;