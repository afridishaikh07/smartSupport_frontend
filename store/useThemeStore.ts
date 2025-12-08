import { create } from "zustand";
import { persist, PersistOptions } from "zustand/middleware";

interface ThemeStore {
    darkMode: boolean;
    toggleTheme: () => void;
    setDarkMode: (value: boolean) => void;
}

type ThemePersist = PersistOptions<ThemeStore>;

export const useThemeStore = create<ThemeStore>()(
    persist(
        (set) => ({
            darkMode: true,
            toggleTheme: () =>
                set((state) => ({ darkMode: !state.darkMode })),
            setDarkMode: (value) => set({ darkMode: value }),
        }),
        {
            name: "theme-storage",
        } as ThemePersist
    )
);
