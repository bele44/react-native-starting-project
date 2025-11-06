import api, { ApiError } from '@/lib/api';
import { tokenService } from '@/lib/storage';
import { LoginFormData, RegisterFormData } from '@/lib/validation';
import { useUserStore } from '@/store/useStore';
import { useMutation, useQueryClient } from '@tanstack/react-query';

// ============================================
// TYPES
// ============================================
interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
  };
  accessToken: string;
  refreshToken: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

// ============================================
// LOGIN MUTATION
// ============================================
export const useLogin = () => {
  const queryClient = useQueryClient();
  const { setUser } = useUserStore();

  return useMutation<AuthResponse, ApiError, LoginFormData>({
    mutationFn: async (credentials: LoginCredentials) => {
      // Call your actual API endpoint
      const { data } = await api.post<AuthResponse>('/auth/login', credentials);
      return data;
    },
    onSuccess: async (data) => {
      try {
        // Save tokens to AsyncStorage
        await tokenService.saveTokens(data.accessToken, data.refreshToken);
        
        // Save user data
        await tokenService.saveUser(data.user);
        
        // Update user store
        setUser(data.user);
        
        // Invalidate user-related queries
        queryClient.invalidateQueries({ queryKey: ['user'] });
        
        console.log('✅ Login successful');
      } catch (error) {
        console.error('Error saving auth data:', error);
        throw error;
      }
    },
    onError: (error) => {
      console.error('❌ Login failed:', error.message);
    },
  });
};

// ============================================
// REGISTER MUTATION
// ============================================
export const useRegister = () => {
  const queryClient = useQueryClient();
  const { setUser } = useUserStore();

  return useMutation<AuthResponse, ApiError, RegisterFormData>({
    mutationFn: async (credentials: RegisterCredentials) => {
      // Call your actual API endpoint
      const { data } = await api.post<AuthResponse>('/auth/register', {
        name: credentials.name,
        email: credentials.email,
        password: credentials.password,
      });
      return data;
    },
    onSuccess: async (data) => {
      try {
        // Save tokens
        await tokenService.saveTokens(data.accessToken, data.refreshToken);
        
        // Save user data
        await tokenService.saveUser(data.user);
        
        // Update user store
        setUser(data.user);
        
        // Invalidate queries
        queryClient.invalidateQueries({ queryKey: ['user'] });
        
        console.log('✅ Registration successful');
      } catch (error) {
        console.error('Error saving auth data:', error);
        throw error;
      }
    },
    onError: (error) => {
      console.error('❌ Registration failed:', error.message);
    },
  });
};

// ============================================
// LOGOUT MUTATION
// ============================================
export const useLogout = () => {
  const queryClient = useQueryClient();
  const { logout: clearUserStore } = useUserStore();

  return useMutation<void, ApiError, void>({
    mutationFn: async () => {
      // Call logout endpoint (if your API has one)
      try {
        await api.post('/auth/logout');
      } catch (error) {
        // Continue with logout even if API call fails
        console.error('Logout API call failed:', error);
      }
    },
    onSuccess: async () => {
      try {
        // Clear all auth data
        await tokenService.clearAll();
        
        // Clear user store
        clearUserStore();
        
        // Clear all queries
        queryClient.clear();
        
        console.log('✅ Logout successful');
      } catch (error) {
        console.error('Error clearing auth data:', error);
      }
    },
  });
};

// ============================================
// REFRESH TOKEN MUTATION
// ============================================
export const useRefreshToken = () => {
  return useMutation<AuthResponse, ApiError, void>({
    mutationFn: async () => {
      const refreshToken = await tokenService.getRefreshToken();
      
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const { data } = await api.post<AuthResponse>('/auth/refresh', {
        refreshToken,
      });
      
      return data;
    },
    onSuccess: async (data) => {
      await tokenService.saveTokens(data.accessToken, data.refreshToken);
      console.log('✅ Token refreshed');
    },
    onError: (error) => {
      console.error('❌ Token refresh failed:', error);
      // Clear auth and redirect to login
      tokenService.clearAll();
    },
  });
};

// ============================================
// CHANGE PASSWORD MUTATION
// ============================================
interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export const useChangePassword = () => {
  return useMutation<void, ApiError, ChangePasswordData>({
    mutationFn: async (data: ChangePasswordData) => {
      await api.post('/auth/change-password', data);
    },
    onSuccess: () => {
      console.log('✅ Password changed successfully');
    },
    onError: (error) => {
      console.error('❌ Password change failed:', error.message);
    },
  });
};

// ============================================
// FORGOT PASSWORD MUTATION
// ============================================
interface ForgotPasswordData {
  email: string;
}

export const useForgotPassword = () => {
  return useMutation<void, ApiError, ForgotPasswordData>({
    mutationFn: async (data: ForgotPasswordData) => {
      await api.post('/auth/forgot-password', data);
    },
    onSuccess: () => {
      console.log('✅ Password reset email sent');
    },
  });
};

// ============================================
// RESET PASSWORD MUTATION
// ============================================
interface ResetPasswordData {
  token: string;
  password: string;
}

export const useResetPassword = () => {
  return useMutation<void, ApiError, ResetPasswordData>({
    mutationFn: async (data: ResetPasswordData) => {
      await api.post('/auth/reset-password', data);
    },
    onSuccess: () => {
      console.log('✅ Password reset successful');
    },
  });
};

