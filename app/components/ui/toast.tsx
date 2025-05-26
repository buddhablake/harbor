import React from "react";
import * as Toast from "@radix-ui/react-toast";
import { Box, Flex, Text, IconButton } from "@radix-ui/themes";
import {
  Cross2Icon,
  CheckCircledIcon,
  ExclamationTriangleIcon,
  InfoCircledIcon,
} from "@radix-ui/react-icons";

export interface ToastData {
  id: string;
  title: string;
  description?: string;
  type: "success" | "error" | "info" | "warning";
  duration?: number;
}

interface ToastItemProps {
  toast: ToastData;
  onClose: (id: string) => void;
}

const ToastItem = ({ toast, onClose }: ToastItemProps) => {
  const getIcon = () => {
    switch (toast.type) {
      case "success":
        return <CheckCircledIcon />;
      case "error":
        return <ExclamationTriangleIcon />;
      case "warning":
        return <ExclamationTriangleIcon />;
      case "info":
        return <InfoCircledIcon />;
    }
  };

  const getColor = () => {
    switch (toast.type) {
      case "success":
        return "jade";
      case "error":
        return "red";
      case "warning":
        return "amber";
      case "info":
        return "blue";
    }
  };

  return (
    <Toast.Root
      duration={toast.duration || 5000}
      onOpenChange={(open) => !open && onClose(toast.id)}
    >
      <Box p="3" minWidth="300px" maxWidth="400px">
        <Flex align="start" gap="3">
          <Box>{getIcon()}</Box>

          <Flex direction="column" gap="1" flexGrow="1">
            <Toast.Title asChild>
              <Text size="2" weight="medium" color={getColor()}>
                {toast.title}
              </Text>
            </Toast.Title>

            {toast.description && (
              <Toast.Description asChild>
                <Text size="2" color="gray">
                  {toast.description}
                </Text>
              </Toast.Description>
            )}
          </Flex>

          <Toast.Close asChild>
            <IconButton
              size="1"
              variant="ghost"
              color="gray"
              onClick={() => onClose(toast.id)}
            >
              <Cross2Icon />
            </IconButton>
          </Toast.Close>
        </Flex>
      </Box>
    </Toast.Root>
  );
};

interface ToastProviderProps {
  children: React.ReactNode;
}

export const ToastProvider = ({ children }: ToastProviderProps) => {
  return (
    <Toast.Provider swipeDirection="right">
      {children}
      <Toast.Viewport />
    </Toast.Provider>
  );
};

export { ToastItem };
