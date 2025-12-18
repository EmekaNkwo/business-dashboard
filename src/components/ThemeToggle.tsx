"use client";

import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/store/themeStore";
import { Button } from "./ui/Button";
import { text, cn } from '@/lib/theme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <Button
      variant="ghost"
      onClick={toggleTheme}
      className="p-2 rounded-lg"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className={cn('w-5 h-5', text.label)} />
      ) : (
        <Moon className={cn('w-5 h-5', text.label)} />
      )}
    </Button>
  );
}

