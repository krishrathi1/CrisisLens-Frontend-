import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { AuthApiService, User, LoginData, SignupData } from "../services/authApi";

interface AuthStoreState {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
    
    // Actions
    setUser: (user: User | null) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    clearError: () => void;
    
    // Auth Actions
    signup: (data: SignupData) => Promise<boolean>;
    login: (data: LoginData) => Promise<boolean>;
    logout: () => Promise<void>;
    getCurrentUser: () => Promise<void>;
    verifyEmail: (token: string) => Promise<boolean>;
    forgotPassword: (email: string) => Promise<boolean>;
    resetPassword: (token: string, newPassword: string, confirmPassword: string) => Promise<boolean>;
    
    // Utility Actions
    checkAuthStatus: () => void;
    clearAuth: () => void;
}

export const useAuthStore = create<AuthStoreState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            loading: false,
            error: null,
            
            // Basic setters
            setUser: (user) => set({ user, isAuthenticated: !!user }),
            setLoading: (loading) => set({ loading }),
            setError: (error) => set({ error }),
            clearError: () => set({ error: null }),
            
            // Sign up new user
            signup: async (data: SignupData) => {
                set({ loading: true, error: null });
                try {
                    const response = await AuthApiService.signup(data);
                    
                    if (response.success) {
                        set({ 
                            user: response.data.user, 
                            isAuthenticated: true,
                            loading: false 
                        });
                        console.log('✅ Signup successful:', response.data.user.email);
                        return true;
                    } else {
                        set({ 
                            error: response.message || 'Signup failed', 
                            loading: false 
                        });
                        return false;
                    }
                } catch (error: any) {
                    const errorMessage = error.message || 'Network error during signup';
                    set({ error: errorMessage, loading: false });
                    console.error('❌ Signup error:', error);
                    return false;
                }
            },
            
            // Log in user
            login: async (data: LoginData) => {
                set({ loading: true, error: null });
                try {
                    const response = await AuthApiService.login(data);
                    
                    if (response.success) {
                        set({ 
                            user: response.data.user, 
                            isAuthenticated: true,
                            loading: false 
                        });
                        console.log('✅ Login successful:', response.data.user.email);
                        return true;
                    } else {
                        set({ 
                            error: response.message || 'Login failed', 
                            loading: false 
                        });
                        return false;
                    }
                } catch (error: any) {
                    const errorMessage = error.message || 'Invalid login credentials';
                    set({ error: errorMessage, loading: false });
                    console.error('❌ Login error:', error);
                    return false;
                }
            },
            
            // Log out user
            logout: async () => {
                set({ loading: true });
                try {
                    await AuthApiService.logout();
                    set({ 
                        user: null, 
                        isAuthenticated: false, 
                        loading: false,
                        error: null 
                    });
                    console.log('✅ Logout successful');
                } catch (error: any) {
                    // Clear state even if logout request fails
                    set({ 
                        user: null, 
                        isAuthenticated: false, 
                        loading: false,
                        error: null 
                    });
                    console.error('❌ Logout error:', error);
                }
            },
            
            // Get current user profile
            getCurrentUser: async () => {
                if (!AuthApiService.isLoggedIn()) return;
                
                set({ loading: true, error: null });
                try {
                    const response = await AuthApiService.getCurrentUser();
                    
                    if (response.success) {
                        set({ 
                            user: response.data.user, 
                            isAuthenticated: true,
                            loading: false 
                        });
                    } else {
                        // Invalid token or user not found
                        set({ 
                            user: null, 
                            isAuthenticated: false,
                            loading: false 
                        });
                        AuthApiService.clearAuthData();
                    }
                } catch (error: any) {
                    console.error('❌ Get current user error:', error);
                    set({ 
                        user: null, 
                        isAuthenticated: false,
                        loading: false 
                    });
                    AuthApiService.clearAuthData();
                }
            },
            
            // Verify email
            verifyEmail: async (token: string) => {
                set({ loading: true, error: null });
                try {
                    const response = await AuthApiService.verifyEmail(token);
                    
                    if (response.success && response.data?.user) {
                        set({ 
                            user: response.data.user,
                            loading: false 
                        });
                        console.log('✅ Email verified successfully');
                        return true;
                    } else {
                        set({ 
                            error: response.message || 'Email verification failed', 
                            loading: false 
                        });
                        return false;
                    }
                } catch (error: any) {
                    const errorMessage = error.message || 'Email verification failed';
                    set({ error: errorMessage, loading: false });
                    console.error('❌ Email verification error:', error);
                    return false;
                }
            },
            
            // Request password reset
            forgotPassword: async (email: string) => {
                set({ loading: true, error: null });
                try {
                    const response = await AuthApiService.forgotPassword(email);
                    set({ loading: false });
                    
                    if (response.success) {
                        console.log('✅ Password reset email sent');
                        return true;
                    } else {
                        set({ error: response.message || 'Failed to send reset email' });
                        return false;
                    }
                } catch (error: any) {
                    const errorMessage = error.message || 'Failed to send reset email';
                    set({ error: errorMessage, loading: false });
                    console.error('❌ Forgot password error:', error);
                    return false;
                }
            },
            
            // Reset password
            resetPassword: async (token: string, newPassword: string, confirmPassword: string) => {
                set({ loading: true, error: null });
                try {
                    const response = await AuthApiService.resetPassword(token, newPassword, confirmPassword);
                    set({ loading: false });
                    
                    if (response.success) {
                        console.log('✅ Password reset successful');
                        return true;
                    } else {
                        set({ error: response.message || 'Password reset failed' });
                        return false;
                    }
                } catch (error: any) {
                    const errorMessage = error.message || 'Password reset failed';
                    set({ error: errorMessage, loading: false });
                    console.error('❌ Reset password error:', error);
                    return false;
                }
            },
            
            // Check authentication status
            checkAuthStatus: () => {
                const isLoggedIn = AuthApiService.isLoggedIn();
                const storedUser = AuthApiService.getStoredUser();
                
                if (isLoggedIn && storedUser) {
                    set({ 
                        user: storedUser, 
                        isAuthenticated: true 
                    });
                    // Optionally refresh user data from server
                    get().getCurrentUser();
                } else {
                    set({ 
                        user: null, 
                        isAuthenticated: false 
                    });
                    AuthApiService.clearAuthData();
                }
            },
            
            // Clear authentication state
            clearAuth: () => {
                set({ 
                    user: null, 
                    isAuthenticated: false, 
                    loading: false,
                    error: null 
                });
                AuthApiService.clearAuthData();
            }
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
            }), // Only persist user data, not loading/error states
        }
    )
);