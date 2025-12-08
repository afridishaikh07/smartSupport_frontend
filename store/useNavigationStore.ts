import { create } from 'zustand';

interface NavigationStore {
    currentPage: string;
    mobileMenuOpen: boolean;
    setCurrentPage: (page: string) => void;
    toggleMobileMenu: () => void;
    closeMobileMenu: () => void;
}

export const useNavigationStore = create((set) => ({
    currentPage: 'chat',
    mobileMenuOpen: false,
    setCurrentPage: (page) => set({ currentPage: page }),
    toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
    closeMobileMenu: () => set({ mobileMenuOpen: false }),
}));
