import { create } from "zustand";

type AuthStore = {
  isLoggedIn: boolean;
  setLoggedIn: (loggedIn: boolean) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
};

export const useAuthStore = create<AuthStore>((set, get) => ({
  isLoggedIn: false,
  setLoggedIn: (loggedIn: boolean) => set({ isLoggedIn: loggedIn }),
  logout: () => set({ isLoggedIn: false }),
  isAuthenticated: () => get().isLoggedIn,
}));
