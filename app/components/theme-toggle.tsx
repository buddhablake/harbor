"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Button, DropdownMenu, Flex, Text } from "@radix-ui/themes";
import { SunIcon, MoonIcon, DesktopIcon } from "@radix-ui/react-icons";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="2">
        <SunIcon />
      </Button>
    );
  }

  const getIcon = () => {
    switch (theme) {
      case "light":
        return <SunIcon />;
      case "dark":
        return <MoonIcon />;
      default:
        return <DesktopIcon />;
    }
  };

  const getLabel = () => {
    switch (theme) {
      case "light":
        return "Light";
      case "dark":
        return "Dark";
      default:
        return "System";
    }
  };

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Button variant="ghost" size="2">
          <Flex align="center" gap="2">
            {getIcon()}
            <Text size="2">{getLabel()}</Text>
          </Flex>
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item onClick={() => setTheme("light")}>
          <Flex align="center" gap="2">
            <SunIcon />
            Light
          </Flex>
        </DropdownMenu.Item>
        <DropdownMenu.Item onClick={() => setTheme("dark")}>
          <Flex align="center" gap="2">
            <MoonIcon />
            Dark
          </Flex>
        </DropdownMenu.Item>
        <DropdownMenu.Item onClick={() => setTheme("system")}>
          <Flex align="center" gap="2">
            <DesktopIcon />
            System
          </Flex>
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
