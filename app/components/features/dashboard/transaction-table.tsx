import { useState } from "react";
import {
  Card,
  Flex,
  Heading,
  Tabs,
  Box,
  Table,
  Text,
  Badge,
  DropdownMenu,
  IconButton,
  Select,
  Button,
} from "@radix-ui/themes";
import {
  DotsHorizontalIcon,
  TrashIcon,
  Pencil1Icon,
  MixerHorizontalIcon,
  Cross2Icon,
} from "@radix-ui/react-icons";
import { Transaction, TransactionData } from "./types";
import { formatDateObjectForDisplay } from "@/app/lib/utils/date-utils";

interface TransactionTableProps {
  transactionData: TransactionData | null;
  isLoading: boolean;
  onDeleteClick: (transaction: Transaction) => void;
  onEditClick: (transaction: Transaction) => void;
}

export function TransactionTable({
  transactionData,
  isLoading,
  onDeleteClick,
  onEditClick,
}: TransactionTableProps) {
  const [activeTab, setActiveTab] = useState<string>("expenses");
  const [expenseFilter, setExpenseFilter] = useState<string>("all");
  const [incomeFilter, setIncomeFilter] = useState<string>("all");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return formatDateObjectForDisplay(new Date(dateString));
  };

  if (isLoading || !transactionData || !transactionData.hasTransactions) {
    return null;
  }

  // Get unique categories for filtering
  const expenseCategories = Array.from(
    new Set(transactionData.expenses.map((t) => t.category.name))
  ).sort();

  const incomeCategories = Array.from(
    new Set(transactionData.income.map((t) => t.category.name))
  ).sort();

  // Filter transactions based on selected filters
  const filteredExpenses =
    expenseFilter === "all"
      ? transactionData.expenses
      : transactionData.expenses.filter(
          (t) => t.category.name === expenseFilter
        );

  const filteredIncome =
    incomeFilter === "all"
      ? transactionData.income
      : transactionData.income.filter((t) => t.category.name === incomeFilter);

  const handleClearExpenseFilter = () => setExpenseFilter("all");
  const handleClearIncomeFilter = () => setIncomeFilter("all");

  return (
    <Card>
      <Flex direction="column" gap="4" p="4">
        <Flex justify="between" align="center">
          <Heading size="4">Recent Transactions</Heading>

          {/* Filter Controls - positioned as flex sibling */}
          <Flex align="center" gap="2">
            {activeTab === "expenses" ? (
              <>
                {expenseFilter !== "all" && (
                  <Button
                    variant="ghost"
                    size="1"
                    onClick={handleClearExpenseFilter}
                    color="gray"
                  >
                    <Cross2Icon />
                    Clear
                  </Button>
                )}
                <Select.Root
                  value={expenseFilter}
                  onValueChange={setExpenseFilter}
                  size="2"
                >
                  <Select.Trigger>
                    <MixerHorizontalIcon />
                    {expenseFilter === "all" ? "All Categories" : expenseFilter}
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="all">All Categories</Select.Item>
                    {expenseCategories.map((category) => (
                      <Select.Item key={category} value={category}>
                        {category}
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select.Root>
              </>
            ) : (
              <>
                {incomeFilter !== "all" && (
                  <Button
                    variant="ghost"
                    size="1"
                    onClick={handleClearIncomeFilter}
                    color="gray"
                  >
                    <Cross2Icon />
                    Clear
                  </Button>
                )}
                <Select.Root
                  value={incomeFilter}
                  onValueChange={setIncomeFilter}
                  size="2"
                >
                  <Select.Trigger>
                    <MixerHorizontalIcon />
                    {incomeFilter === "all" ? "All Categories" : incomeFilter}
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="all">All Categories</Select.Item>
                    {incomeCategories.map((category) => (
                      <Select.Item key={category} value={category}>
                        {category}
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select.Root>
              </>
            )}
          </Flex>
        </Flex>

        <Tabs.Root
          defaultValue="expenses"
          value={activeTab}
          onValueChange={setActiveTab}
        >
          <Tabs.List>
            <Tabs.Trigger value="expenses">
              Expenses ({filteredExpenses.length}/
              {transactionData.expenses.length})
            </Tabs.Trigger>
            <Tabs.Trigger value="income">
              Income ({filteredIncome.length}/{transactionData.income.length})
            </Tabs.Trigger>
          </Tabs.List>

          <Box pt="3">
            <Tabs.Content value="expenses">
              {transactionData.expenses.length > 0 ? (
                <Table.Root>
                  <Table.Header>
                    <Table.Row>
                      <Table.ColumnHeaderCell>
                        Description
                      </Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Category</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Date</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Amount</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Actions</Table.ColumnHeaderCell>
                    </Table.Row>
                  </Table.Header>

                  <Table.Body>
                    {filteredExpenses.map((transaction) => (
                      <Table.Row key={transaction.id}>
                        <Table.Cell>
                          <Text size="2" weight="medium">
                            {transaction.description}
                          </Text>
                        </Table.Cell>
                        <Table.Cell>
                          <Badge color="red" variant="soft">
                            {transaction.category.name}
                          </Badge>
                        </Table.Cell>
                        <Table.Cell>
                          <Text size="2" color="gray">
                            {formatDate(transaction.date)}
                          </Text>
                        </Table.Cell>
                        <Table.Cell>
                          <Text size="2" weight="medium" color="red">
                            -{formatCurrency(transaction.amount)}
                          </Text>
                        </Table.Cell>
                        <Table.Cell>
                          <DropdownMenu.Root>
                            <DropdownMenu.Trigger>
                              <IconButton variant="ghost" size="1">
                                <DotsHorizontalIcon />
                              </IconButton>
                            </DropdownMenu.Trigger>
                            <DropdownMenu.Content>
                              <DropdownMenu.Item
                                color="blue"
                                onClick={() => onEditClick(transaction)}
                              >
                                <Pencil1Icon />
                                Edit
                              </DropdownMenu.Item>
                              <DropdownMenu.Item
                                color="red"
                                onClick={() => onDeleteClick(transaction)}
                              >
                                <TrashIcon />
                                Delete
                              </DropdownMenu.Item>
                            </DropdownMenu.Content>
                          </DropdownMenu.Root>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              ) : (
                <Flex align="center" justify="center" p="6">
                  <Text size="3" color="gray" align="center">
                    No expenses yet. Add your first expense to see it here!
                  </Text>
                </Flex>
              )}
            </Tabs.Content>

            <Tabs.Content value="income">
              {transactionData.income.length > 0 ? (
                <Table.Root>
                  <Table.Header>
                    <Table.Row>
                      <Table.ColumnHeaderCell>
                        Description
                      </Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Category</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Date</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Amount</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Actions</Table.ColumnHeaderCell>
                    </Table.Row>
                  </Table.Header>

                  <Table.Body>
                    {filteredIncome.map((transaction) => (
                      <Table.Row key={transaction.id}>
                        <Table.Cell>
                          <Text size="2" weight="medium">
                            {transaction.description}
                          </Text>
                        </Table.Cell>
                        <Table.Cell>
                          <Badge color="green" variant="soft">
                            {transaction.category.name}
                          </Badge>
                        </Table.Cell>
                        <Table.Cell>
                          <Text size="2" color="gray">
                            {formatDate(transaction.date)}
                          </Text>
                        </Table.Cell>
                        <Table.Cell>
                          <Text size="2" weight="medium" color="green">
                            +{formatCurrency(transaction.amount)}
                          </Text>
                        </Table.Cell>
                        <Table.Cell>
                          <DropdownMenu.Root>
                            <DropdownMenu.Trigger>
                              <IconButton variant="ghost" size="1">
                                <DotsHorizontalIcon />
                              </IconButton>
                            </DropdownMenu.Trigger>
                            <DropdownMenu.Content>
                              <DropdownMenu.Item
                                color="blue"
                                onClick={() => onEditClick(transaction)}
                              >
                                <Pencil1Icon />
                                Edit
                              </DropdownMenu.Item>
                              <DropdownMenu.Item
                                color="red"
                                onClick={() => onDeleteClick(transaction)}
                              >
                                <TrashIcon />
                                Delete
                              </DropdownMenu.Item>
                            </DropdownMenu.Content>
                          </DropdownMenu.Root>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              ) : (
                <Flex align="center" justify="center" p="6">
                  <Text size="3" color="gray" align="center">
                    No income yet. Add your first income to see it here!
                  </Text>
                </Flex>
              )}
            </Tabs.Content>
          </Box>
        </Tabs.Root>
      </Flex>
    </Card>
  );
}
