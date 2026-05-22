import { create } from 'zustand';

export interface User {
  id: string;
  email: string;
  fullName: string;
  username: string;
  role: 'Student' | 'Professional' | 'Developer' | 'Designer' | 'Business Owner' | 'Other';
  defaultExportFormat: 'PDF' | 'DOCX' | 'XLSX' | 'PPTX' | 'TXT';
  avatar?: string;
  tier: 'Free' | 'Pro';
}

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;

  // Auth actions
  setUser: (user: User | null) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setIsLoading: (isLoading: boolean) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  token: null,

  setUser: (user) => set({ user }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setToken: (token) => set({ token }),
  logout: () => set({ user: null, isAuthenticated: false, token: null }),
  updateProfile: (data) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null,
    })),
}));
