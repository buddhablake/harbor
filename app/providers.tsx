"use client";

import { ThemeProvider } from "next-themes";
import { Theme } from "@radix-ui/themes";
import { ThemeSync } from "@/app/components/theme-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Theme
        accentColor="jade"
        grayColor="sage"
        radius="medium"
        scaling="100%"
        panelBackground="translucent"
      >
        <ThemeSync />
        {children}
      </Theme>
    </ThemeProvider>
  );
}
