import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  onboardingComplete: boolean;
  
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  completeOnboarding: () => void;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  role: 'buyer' | 'seller' | 'both';
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  onboardingComplete: false,

  login: async (email, password) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockUser: User = {
      id: 'user-1',
      email,
      name: 'Alex Morgan',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      role: 'both',
      verified: true,
      createdAt: new Date('2023-06-15'),
      location: {
        city: 'San Francisco',
        country: 'USA',
      },
      rating: 4.9,
      totalSales: 47,
      totalPurchases: 23,
    };
    
    set({ user: mockUser, isAuthenticated: true, isLoading: false });
    return true;
  },

  signup: async (data) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: data.email,
      name: data.name,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=d97706&color=fff&size=200`,
      role: data.role,
      verified: false,
      createdAt: new Date(),
    };
    
    set({ user: newUser, isAuthenticated: true, isLoading: false });
    return true;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, onboardingComplete: false });
  },

  completeOnboarding: () => {
    set({ onboardingComplete: true });
  },
}));