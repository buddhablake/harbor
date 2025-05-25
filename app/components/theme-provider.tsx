"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";

export function ThemeSync() {
  const { setTheme } = useTheme();

  useEffect(() => {
    // Load user's saved theme preference from the database
    const loadThemePreference = async () => {
      try {
        const response = await fetch("/api/settings");
        if (response.ok) {
          const settings = await response.json();
          if (settings.theme) {
            setTheme(settings.theme);
          }
        }
      } catch (error) {
        console.error("Failed to load theme preference:", error);
      }
    };

    loadThemePreference();
  }, [setTheme]);

  return null; // This component doesn't render anything
}
