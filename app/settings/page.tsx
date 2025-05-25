"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  Container,
  Flex,
  Heading,
  Text,
  Card,
  Button,
  Box,
  Switch,
} from "@radix-ui/themes";
import { SunIcon, MoonIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

export default function SettingsPage() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <Container size="3" p="4">
        <Flex direction="column" gap="4">
          <Text>Loading settings...</Text>
        </Flex>
      </Container>
    );
  }

  const isDarkMode = theme === "dark";

  const handleThemeToggle = async (checked: boolean) => {
    const newTheme = checked ? "dark" : "light";
    setTheme(newTheme);

    // Save to database immediately
    try {
      await fetch("/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ theme: newTheme }),
      });
    } catch (error) {
      console.error("Failed to save theme:", error);
    }
  };

  return (
    <Container size="3" p="4">
      <Flex direction="column" gap="6">
        {/* Header */}
        <Flex align="center" gap="3">
          <Button variant="ghost" size="2" asChild>
            <Link href="/">
              <ArrowLeftIcon size={16} />
            </Link>
          </Button>
          <Flex direction="column" gap="1">
            <Heading size="6">Settings</Heading>
            <Text size="3" color="gray">
              Customize your FinanceFlow experience
            </Text>
          </Flex>
        </Flex>

        {/* Theme Toggle */}
        <Card>
          <Flex direction="column" gap="4" p="4">
            <Heading size="4">Appearance</Heading>

            <Flex justify="between" align="center">
              <Box>
                <Flex align="center" gap="2" mb="1">
                  <SunIcon />
                  <Text size="2" weight="medium">
                    Dark Mode
                  </Text>
                  <MoonIcon />
                </Flex>
                <Text size="2" color="gray">
                  Switch between light and dark themes
                </Text>
              </Box>
              <Switch
                checked={isDarkMode}
                onCheckedChange={handleThemeToggle}
                size="2"
              />
            </Flex>
          </Flex>
        </Card>
      </Flex>
    </Container>
  );
}
