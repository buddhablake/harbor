import { Flex, Heading, Text, Button, DropdownMenu } from "@radix-ui/themes";
import {
  TrendingUpIcon,
  TrendingDownIcon,
  PlusIcon,
  SettingsIcon,
} from "lucide-react";
import Link from "next/link";

export function DashboardHeader() {
  return (
    <Flex justify="between" align="center">
      <Flex direction="column" gap="2">
        <Heading size="8">FinanceFlow</Heading>
        <Text size="4" color="gray">
          Track your money, one step at a time
        </Text>
      </Flex>

      <Flex align="center" gap="3">
        <Button variant="ghost" size="2" asChild>
          <Link href="/settings">
            <SettingsIcon size={16} />
          </Link>
        </Button>

        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            <Button size="3">
              <PlusIcon size={16} />
              Add Transaction
            </Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item asChild>
              <Link href="/add-income">
                <Flex align="center" gap="2">
                  <TrendingUpIcon size={16} color="green" />
                  Add Income
                </Flex>
              </Link>
            </DropdownMenu.Item>
            <DropdownMenu.Item asChild>
              <Link href="/add-expense">
                <Flex align="center" gap="2">
                  <TrendingDownIcon size={16} color="red" />
                  Add Expense
                </Flex>
              </Link>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Flex>
    </Flex>
  );
}
