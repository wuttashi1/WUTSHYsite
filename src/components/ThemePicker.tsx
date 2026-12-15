"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useLocale } from "./LocaleProvider";

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const { t } = useLocale();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <label className="theme-picker" title={t("Theme")}>
      <Moon size={18} aria-hidden />
      <Sun size={19} aria-hidden />
      <select aria-label={t("Theme")} value={mounted ? theme : "system"}
        onChange={event => setTheme(event.target.value)}>
        <option value="system">{t("Use device theme")}</option>
        <option value="light">{t("Light theme")}</option>
        <option value="dark">{t("Dark theme")}</option>
      </select>
    </label>
  );
}
