"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Box, Flex, IconButton, Separator, Tooltip } from "@radix-ui/themes";
import {
  ChevronLeftIcon,
  GearIcon,
  HamburgerMenuIcon,
  HomeIcon,
} from "@radix-ui/react-icons";
import { motion } from "motion/react";
import { NavLink } from "@/app/components/layout/navigation/nav-link";

const MotionBox = motion.create(Box);

export function SideNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (navHref: string) => {
    if (navHref === "/") return pathname === "/";
    return pathname.startsWith(navHref);
  };

  const mainNavItems = [{ label: "Dashboard", href: "/", icon: HomeIcon }];

  const utilityNavItems = [
    { label: "Settings", href: "/settings", icon: GearIcon },
  ];

  return (
    <MotionBox
      animate={{ width: isOpen ? 200 : 60 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      initial={false}
      height="100vh"
    >
      <Flex direction="column" width="100%" p="2" gap="4" height="100%" py="5">
        {/* Toggle Button */}
        <Flex justify={isOpen ? "end" : "center"} width="100%">
          <Tooltip
            content={isOpen ? "Collapse navigation" : "Expand navigation"}
          >
            <IconButton
              onClick={() => setIsOpen((prev) => !prev)}
              size="2"
              variant="ghost"
              color="gray"
            >
              {isOpen ? <ChevronLeftIcon /> : <HamburgerMenuIcon />}
            </IconButton>
          </Tooltip>
        </Flex>

        <Separator size="4" />

        {/* Main Navigation */}
        <Flex direction="column" gap="1">
          {mainNavItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              isActive={isActive(item.href)}
              label={item.label}
              icon={item.icon}
              isOpen={isOpen}
            />
          ))}
        </Flex>

        <Box flexGrow="1" />

        {/* Utility Navigation */}
        <Flex direction="column" gap="1">
          {utilityNavItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              isActive={isActive(item.href)}
              label={item.label}
              icon={item.icon}
              isOpen={isOpen}
            />
          ))}
        </Flex>
      </Flex>
    </MotionBox>
  );
}
