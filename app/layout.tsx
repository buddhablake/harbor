import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@radix-ui/themes/styles.css";
import "@/app/globals.css";
import { Providers } from "@/app/providers";
import { Flex, Box } from "@radix-ui/themes";
import { SideNavigation } from "@/app/components/layout/navigation/side-navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FinanceFlow - Autism-Friendly Budget Tracker",
  description:
    "A simple, accessible finance and budget tracker designed for people with autism",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Providers>
          <Flex height="100vh">
            <SideNavigation />
            <Box flexGrow="1" minHeight="100vh">
              <Flex direction="column" gap="2" py="8" px="4">
                {children}
              </Flex>
            </Box>
          </Flex>
        </Providers>
      </body>
    </html>
  );
}
