"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/store/themeStore";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { initTheme } = useThemeStore();

  useEffect(() => {
    // Initialize theme from localStorage on mount
    initTheme();
  }, [initTheme]);

  return <>{children}</>;
}

