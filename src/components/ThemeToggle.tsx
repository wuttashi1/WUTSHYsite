"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useLocale } from "./LocaleProvider";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLocale();
  const label = t("Toggle theme");

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Moon size={18} aria-hidden />
      <Sun size={19} aria-hidden />
    </button>
  );
}
