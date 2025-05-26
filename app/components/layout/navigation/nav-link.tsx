"use client";

import Link from "next/link";
import { Flex, Text, Tooltip, Box } from "@radix-ui/themes";
import { motion } from "motion/react";

export interface NavLinkProps {
  href: string;
  isActive: boolean;
  label: string;
  icon: React.ComponentType;
  isOpen: boolean;
}

const MotionBox = motion.create(Box);

export function NavLink({
  href,
  isActive,
  label,
  icon: Icon,
  isOpen,
}: NavLinkProps) {
  const content = (
    <MotionBox
      initial={false}
      animate={{
        backgroundColor: isActive ? "var(--accent-a3)" : "transparent",
        color: isActive ? "var(--accent-a11)" : "var(--gray-11)",
      }}
      transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
      p="2"
      asChild
    >
      <Link href={href}>
        <Flex
          align="center"
          gap="2"
          width="100%"
          justify={isOpen ? "start" : "center"}
        >
          <Icon />
          {isOpen && (
            <Text size="3" weight="medium" truncate>
              {label}
            </Text>
          )}
        </Flex>
      </Link>
    </MotionBox>
  );

  if (!isOpen) {
    return (
      <Tooltip content={label} side="right">
        {content}
      </Tooltip>
    );
  }

  return content;
}
