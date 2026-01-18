import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  name: string;
  token: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => {
  // Load from localStorage on init
  const storedUser = typeof window !== 'undefined' ? localStorage.getItem('auth-user') : null;
  const initialUser = storedUser ? JSON.parse(storedUser) : null;

  return {
    user: initialUser,
    isAuthenticated: !!initialUser,
    login: (user) => {
      localStorage.setItem('auth-user', JSON.stringify(user));
      set({ user, isAuthenticated: true });
    },
    logout: () => {
      localStorage.removeItem('auth-user');
      set({ user: null, isAuthenticated: false });
    },
    updateUser: (userData) => {
      const currentUser = get().user;
      if (currentUser) {
        const updatedUser = { ...currentUser, ...userData };
        localStorage.setItem('auth-user', JSON.stringify(updatedUser));
        set({ user: updatedUser });
      }
    },
  };
});