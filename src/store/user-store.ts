import { create } from 'zustand';

interface User {
    loading: boolean;
    isAuthenticated: boolean;
    trigger: string;
    setLoading: (loading: boolean) => void;
    setIsAuthenticated: (isAuthenticated: boolean) => void;
    setTrigger: () => void;

}

export const useUserStore = create<User>((set) => ({
    loading: false,
    isAuthenticated: false,
    trigger: "",
    setLoading: (loading: boolean) => set({ loading }),
    setIsAuthenticated: (isAuthenticated: boolean) => set({ isAuthenticated }),
    setTrigger: () => set({ trigger: new Date().toISOString() }),
}));