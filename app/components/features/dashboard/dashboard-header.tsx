import { Flex, Heading, Text, Button, DropdownMenu } from "@radix-ui/themes";
import {
  TriangleUpIcon,
  TriangleDownIcon,
  PlusIcon,
  UploadIcon,
} from "@radix-ui/react-icons";

interface DashboardHeaderProps {
  onAddIncomeClick: () => void;
  onAddExpenseClick: () => void;
  onUploadBankStatementClick: () => void;
}

export function DashboardHeader({
  onAddIncomeClick,
  onAddExpenseClick,
  onUploadBankStatementClick,
}: DashboardHeaderProps) {
  return (
    <Flex justify="between" align="center">
      <Flex direction="column" gap="2">
        <Heading size="8">FinanceFlow</Heading>
        <Text size="4" color="gray">
          Track your money, one step at a time
        </Text>
      </Flex>

      <Flex align="center" gap="3">
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            <Button size="3">
              <PlusIcon />
              Add Transaction
            </Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item onClick={onAddIncomeClick}>
              <Flex align="center" gap="2">
                <TriangleUpIcon color="green" />
                Add Income
              </Flex>
            </DropdownMenu.Item>
            <DropdownMenu.Item onClick={onAddExpenseClick}>
              <Flex align="center" gap="2">
                <TriangleDownIcon color="red" />
                Add Expense
              </Flex>
            </DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item onClick={onUploadBankStatementClick}>
              <Flex align="center" gap="2">
                <UploadIcon color="blue" />
                Upload Bank Statement
              </Flex>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Flex>
    </Flex>
  );
}
