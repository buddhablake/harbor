"use client";

import { ThemeProvider } from "next-themes";
import { Theme } from "@radix-ui/themes";
import { ThemeSync } from "@/app/components/theme-provider";
import { ToastProvider } from "@/app/components/ui/toast";
import { ToastContextProvider } from "@/app/hooks/use-toast";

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
        <ToastProvider>
          <ToastContextProvider>
            <ThemeSync />
            {children}
          </ToastContextProvider>
        </ToastProvider>
      </Theme>
    </ThemeProvider>
  );
}
