import { create } from "zustand";
import axiosClient from "../api/axiosClient";

interface AuthState {
  user: any | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,

  login: async (email, password) => {
    const res = await axiosClient.post("/auth/login", { email, password });
    set({ user: res.data.user });
  },

  logout: async () => {
    await axiosClient.post("/auth/logout");
    set({ user: null });
  },
}));
