import { create } from "zustand";

const STORAGE_KEY = "theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

const getStoredTheme = () => {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
};

const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
};

const initialTheme = getStoredTheme() ?? (systemDark.matches ? "dark" : "light");
applyTheme(initialTheme);

export const useThemeStore = create((set, get) => ({
    theme: initialTheme,

    toggleTheme: () => {
        const next = get().theme === "dark" ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
        set({ theme: next });
    },
}));

systemDark.addEventListener("change", (event) => {
    if (getStoredTheme()) return;
    const theme = event.matches ? "dark" : "light";
    applyTheme(theme);
    useThemeStore.setState({ theme });
});
