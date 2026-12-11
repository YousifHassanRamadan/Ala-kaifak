"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { useAppTheme } from "./ThemeProvider";

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { resolvedTheme, setTheme } = useAppTheme();
  const { t } = useTranslation();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={isDark ? t("common.theme.switchToLight") : t("common.theme.switchToDark")}
      title={isDark ? t("common.theme.switchToLight") : t("common.theme.switchToDark")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`theme-switcher rounded-full border-border bg-card text-foreground hover:bg-accent ${compact ? "size-10" : "size-11"}`}
    >
      <span className="relative grid size-5 place-items-center" aria-hidden="true">
        <Sun className={`absolute size-[18px] transition-all duration-300 ${isDark ? "rotate-0 scale-100" : "-rotate-45 scale-0"}`} />
        <Moon className={`absolute size-[18px] transition-all duration-300 ${isDark ? "rotate-45 scale-0" : "rotate-0 scale-100"}`} />
      </span>
    </Button>
  );
}
