// Auth Store with Role-Based Access
import { create } from 'zustand';

export type UserRole = 'user' | 'merchant' | 'admin' | null;

interface Wallet {
  inrtBalance: number;
  usdtBalance: number;
  inrtAddress?: string;
  usdtAddress?: string;
}

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  wallet: Wallet;
  kycStatus: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  register: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  updateWallet: (inrtAmount: number, usdtAmount: number) => void;
  getUser: () => User | null;
  getRole: () => UserRole;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (email: string, password: string, role: UserRole) => {
    set({ isLoading: true });
    try {
      // Mock login - replace with actual API call
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split('@')[0],
        role,
        wallet: {
          inrtBalance: role === 'merchant' ? 100000 : 50000,
          usdtBalance: role === 'merchant' ? 5000 : 1000,
        },
        kycStatus: 'approved',
        createdAt: new Date().toISOString(),
      };
      set({ user: mockUser, isAuthenticated: true });
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  register: async (email: string, password: string, name: string, role: UserRole) => {
    set({ isLoading: true });
    try {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        role,
        wallet: {
          inrtBalance: 0,
          usdtBalance: 0,
        },
        kycStatus: 'pending',
        createdAt: new Date().toISOString(),
      };
      set({ user: newUser, isAuthenticated: true });
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  updateWallet: (inrtAmount: number, usdtAmount: number) => {
    set((state) => ({
      user: state.user
        ? {
            ...state.user,
            wallet: {
              ...state.user.wallet,
              inrtBalance: state.user.wallet.inrtBalance + inrtAmount,
              usdtBalance: state.user.wallet.usdtBalance + usdtAmount,
            },
          }
        : null,
    }));
  },

  getUser: () => {
    const state = get();
    return state.user;
  },

  getRole: () => {
    const state = get();
    return state.user?.role || null;
  },
}));
