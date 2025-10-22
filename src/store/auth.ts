import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type AuthState = {
  token: string | null;
  email: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: () => boolean;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      email: null,
      login: async (email, _password) => {
        await new Promise((r) => setTimeout(r, 500));
        const tokenFake = "tenpo-fake-token";
        set({ token: tokenFake, email });
      },
      logout: () => set({ token: null, email: null }),
      isAuthenticated: () => Boolean(get().token),
    }),
    {
      name: "tenpo-auth",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (s) => ({ token: s.token, email: s.email }),
    }
  )
);
