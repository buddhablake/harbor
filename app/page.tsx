"use client";

import { useState, useEffect } from "react";
import {
  Container,
  Flex,
  Heading,
  Text,
  Card,
  Button,
  Box,
  Tabs,
  Table,
  Badge,
  Grid,
  DropdownMenu,
} from "@radix-ui/themes";
import {
  TrendingUpIcon,
  TrendingDownIcon,
  DollarSignIcon,
  PlusIcon,
  SettingsIcon,
} from "lucide-react";
import Link from "next/link";

interface BalanceData {
  balance: number;
  totalIncome: number;
  totalExpenses: number;
  hasTransactions: boolean;
  transactionCount?: number;
}

interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string;
  type: string;
  category: {
    name: string;
  };
}

interface TransactionData {
  income: Transaction[];
  expenses: Transaction[];
  hasTransactions: boolean;
}

export default function Dashboard() {
  const [balanceData, setBalanceData] = useState<BalanceData | null>(null);
  const [transactionData, setTransactionData] =
    useState<TransactionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [balanceResponse, transactionsResponse] = await Promise.all([
          fetch("/api/balance"),
          fetch("/api/transactions/recent"),
        ]);

        const balance = await balanceResponse.json();
        const transactions = await transactionsResponse.json();

        setBalanceData(balance);
        setTransactionData(transactions);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const getBalanceColor = (balance: number) => {
    if (balance > 0) return "green";
    if (balance < 0) return "red";
    return "gray";
  };

  const getBalanceMessage = (data: BalanceData) => {
    if (!data.hasTransactions) {
      return {
        title: "Ready to see your balance?",
        message: "Add your first transaction to start tracking your money!",
        color: "blue" as const,
      };
    }

    if (data.balance > 0) {
      return {
        title: `${formatCurrency(data.balance)}`,
        message:
          "Great job! You're spending less than you earn. Keep it up! 👏",
        color: "green" as const,
      };
    }

    if (data.balance < 0) {
      return {
        title: `${formatCurrency(data.balance)}`,
        message:
          "You're spending more than you earn. Consider adding income or reducing expenses.",
        color: "red" as const,
      };
    }

    return {
      title: `${formatCurrency(data.balance)}`,
      message: "You're breaking even - income equals expenses.",
      color: "gray" as const,
    };
  };

  return (
    <Container size="4" p="4">
      <Flex direction="column" gap="6">
        {/* Header with Add Transaction Button and Theme Toggle */}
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

        {/* Dashboard Grid */}
        <Grid columns={{ initial: "1", md: "3" }} gap="4" width="100%">
          {/* Current Balance Card */}
          <Box>
            <Card>
              <Flex direction="column" gap="3" p="4">
                <Flex align="center" gap="2">
                  <DollarSignIcon size={20} color="gray" />
                  <Text size="2" weight="medium" color="gray">
                    Current Balance
                  </Text>
                </Flex>

                {!isLoading && balanceData && (
                  <>
                    <Heading
                      size="6"
                      color={getBalanceMessage(balanceData).color}
                    >
                      {getBalanceMessage(balanceData).title}
                    </Heading>

                    <Text size="2" color="gray">
                      {balanceData.hasTransactions
                        ? `${balanceData.transactionCount} transaction${
                            balanceData.transactionCount !== 1 ? "s" : ""
                          }`
                        : "No transactions yet"}
                    </Text>
                  </>
                )}
              </Flex>
            </Card>
          </Box>

          {/* Total Income Card */}
          <Box>
            <Card>
              <Flex direction="column" gap="3" p="4">
                <Flex align="center" gap="2">
                  <TrendingUpIcon size={20} color="green" />
                  <Text size="2" weight="medium" color="gray">
                    Total Income
                  </Text>
                </Flex>

                {!isLoading && balanceData && (
                  <>
                    <Heading size="6" color="green">
                      {formatCurrency(balanceData.totalIncome)}
                    </Heading>

                    <Text size="2" color="gray">
                      {transactionData?.income.length || 0} income entries
                    </Text>
                  </>
                )}
              </Flex>
            </Card>
          </Box>

          {/* Total Expenses Card */}
          <Box>
            <Card>
              <Flex direction="column" gap="3" p="4">
                <Flex align="center" gap="2">
                  <TrendingDownIcon size={20} color="red" />
                  <Text size="2" weight="medium" color="gray">
                    Total Expenses
                  </Text>
                </Flex>

                {!isLoading && balanceData && (
                  <>
                    <Heading size="6" color="red">
                      {formatCurrency(balanceData.totalExpenses)}
                    </Heading>

                    <Text size="2" color="gray">
                      {transactionData?.expenses.length || 0} expense entries
                    </Text>
                  </>
                )}
              </Flex>
            </Card>
          </Box>
        </Grid>

        {/* Recent Transactions */}
        {!isLoading && transactionData && transactionData.hasTransactions && (
          <Card>
            <Flex direction="column" gap="4" p="4">
              <Heading size="4">Recent Transactions</Heading>

              <Tabs.Root defaultValue="expenses">
                <Tabs.List>
                  <Tabs.Trigger value="expenses">
                    Expenses ({transactionData.expenses.length})
                  </Tabs.Trigger>
                  <Tabs.Trigger value="income">
                    Income ({transactionData.income.length})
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
                            <Table.ColumnHeaderCell>
                              Category
                            </Table.ColumnHeaderCell>
                            <Table.ColumnHeaderCell>
                              Date
                            </Table.ColumnHeaderCell>
                            <Table.ColumnHeaderCell>
                              Amount
                            </Table.ColumnHeaderCell>
                          </Table.Row>
                        </Table.Header>

                        <Table.Body>
                          {transactionData.expenses.map((transaction) => (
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
                            </Table.Row>
                          ))}
                        </Table.Body>
                      </Table.Root>
                    ) : (
                      <Flex align="center" justify="center" p="6">
                        <Text size="3" color="gray" align="center">
                          No expenses yet. Add your first expense to see it
                          here!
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
                            <Table.ColumnHeaderCell>
                              Category
                            </Table.ColumnHeaderCell>
                            <Table.ColumnHeaderCell>
                              Date
                            </Table.ColumnHeaderCell>
                            <Table.ColumnHeaderCell>
                              Amount
                            </Table.ColumnHeaderCell>
                          </Table.Row>
                        </Table.Header>

                        <Table.Body>
                          {transactionData.income.map((transaction) => (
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
        )}

        {/* Encouragement for new users */}
        {!isLoading &&
          (!transactionData || !transactionData.hasTransactions) && (
            <Card variant="surface">
              <Flex p="4" align="center" justify="center">
                <Text size="3" color="blue" align="center">
                  💡 Click "Add Transaction" in the top right to start tracking
                  your money!
                </Text>
              </Flex>
            </Card>
          )}
      </Flex>
    </Container>
  );
}
