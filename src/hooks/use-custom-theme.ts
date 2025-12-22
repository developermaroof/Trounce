"use client";

import { useEffect, useState, useCallback } from "react";
import { useTheme } from "next-themes";

export interface CustomThemeColors {
  primary?: string;
  primaryForeground?: string;
  background?: string;
  foreground?: string;
  secondary?: string;
  secondaryForeground?: string;
  accent?: string;
  accentForeground?: string;
  muted?: string;
  mutedForeground?: string;
  border?: string;
  ring?: string;
}

const STORAGE_KEY = "custom-theme-colors";

// Helper to convert camelCase to kebab-case for CSS variables
const toCssVar = (key: string) => {
  return `--${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`;
};

export function useCustomTheme() {
  const { resolvedTheme } = useTheme();
  const [customColors, setCustomColors] = useState<CustomThemeColors>({});

  // Apply custom colors to CSS variables
  const applyCustomColors = useCallback((colors: CustomThemeColors) => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;

    Object.entries(colors).forEach(([key, value]) => {
      if (value) {
        const cssVar = toCssVar(key);
        root.style.setProperty(cssVar, value);
      }
    });
  }, []);

  // Load custom colors from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setCustomColors(parsed);
        applyCustomColors(parsed);
      } catch (error) {
        console.error("Failed to parse custom theme colors:", error);
      }
    }
  }, [applyCustomColors]);

  // Update custom colors and persist to localStorage
  const updateCustomColors = useCallback(
    (colors: Partial<CustomThemeColors>) => {
      setCustomColors((prev) => {
        const updated = { ...prev, ...colors };
        if (typeof window !== "undefined") {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          applyCustomColors(updated);
        }
        return updated;
      });
    },
    [applyCustomColors]
  );

  // Reset to default colors
  const resetCustomColors = useCallback(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;

    // Remove custom CSS variables
    Object.keys(customColors).forEach((key) => {
      const cssVar = toCssVar(key);
      root.style.removeProperty(cssVar);
    });

    setCustomColors({});
    localStorage.removeItem(STORAGE_KEY);
  }, [customColors]);

  // Re-apply colors when theme changes (to ensure they persist)
  useEffect(() => {
    if (Object.keys(customColors).length > 0) {
      applyCustomColors(customColors);
    }
  }, [resolvedTheme, customColors, applyCustomColors]);

  return {
    customColors,
    updateCustomColors,
    resetCustomColors,
  };
}
