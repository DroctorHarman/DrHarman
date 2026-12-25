"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { STORAGE_KEYS, readString, writeString } from "@/lib/dashboard/storage";

export type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Runs before paint (injected in the dashboard layout) so a stored dark theme
 * never flashes white. Kept dependency-free and CSP-safe (inline script is
 * already permitted by next.config.ts).
 */
export const THEME_BOOT_SCRIPT = `(function(){try{var t=window.localStorage.getItem("${STORAGE_KEYS.theme}");if(t!=="dark"&&t!=="light"){t="light"}document.documentElement.setAttribute("data-theme",t)}catch(e){document.documentElement.setAttribute("data-theme","light")}})();`;

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    const stored = readString(STORAGE_KEYS.theme);
    if (stored === "dark" || stored === "light") {
      // The boot script already painted the right theme; this only syncs React.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setThemeState(stored);
      applyTheme(stored);
    } else {
      applyTheme("light");
    }
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    writeString(STORAGE_KEYS.theme, next);
    applyTheme(next);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
    }),
    [theme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside <ThemeProvider>");
  return context;
}
