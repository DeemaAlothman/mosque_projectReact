// src/store/useThemeStore.ts
import { create } from "zustand";

interface ThemeState {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => {
  // نحاول قراءة الحالة من localStorage مرة واحدة فقط عند البداية
  const storedTheme =
    (localStorage.getItem("theme") as "light" | "dark") || "light";

  // نطبق كلاس dark مباشرة هنا
  if (storedTheme === "dark") {
    document.documentElement.classList.add("dark");
  }

  return {
    theme: storedTheme,
    setTheme: (theme) => {
      document.documentElement.classList.toggle("dark", theme === "dark");
      localStorage.setItem("theme", theme);
      set({ theme });
    },
    toggleTheme: () =>
      set((state) => {
        const newTheme = state.theme === "dark" ? "light" : "dark";
        document.documentElement.classList.toggle("dark", newTheme === "dark");
        localStorage.setItem("theme", newTheme);
        return { theme: newTheme };
      }),
  };
});
