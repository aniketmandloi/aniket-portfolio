"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-ink"
    >
      <Sun className="hidden h-5 w-5 dark:block" strokeWidth={1.75} />
      <Moon className="h-5 w-5 dark:hidden" strokeWidth={1.75} />
    </button>
  );
}
