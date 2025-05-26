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
} from "@radix-ui/themes";
import { MoreHorizontalIcon, TrashIcon, EditIcon } from "lucide-react";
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

  return (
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
                      <Table.ColumnHeaderCell>Category</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Date</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Amount</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Actions</Table.ColumnHeaderCell>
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
                        <Table.Cell>
                          <DropdownMenu.Root>
                            <DropdownMenu.Trigger>
                              <IconButton variant="ghost" size="1">
                                <MoreHorizontalIcon size={16} />
                              </IconButton>
                            </DropdownMenu.Trigger>
                            <DropdownMenu.Content>
                              <DropdownMenu.Item
                                color="blue"
                                onClick={() => onEditClick(transaction)}
                              >
                                <EditIcon size={14} />
                                Edit
                              </DropdownMenu.Item>
                              <DropdownMenu.Item
                                color="red"
                                onClick={() => onDeleteClick(transaction)}
                              >
                                <TrashIcon size={14} />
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
                        <Table.Cell>
                          <DropdownMenu.Root>
                            <DropdownMenu.Trigger>
                              <IconButton variant="ghost" size="1">
                                <MoreHorizontalIcon size={16} />
                              </IconButton>
                            </DropdownMenu.Trigger>
                            <DropdownMenu.Content>
                              <DropdownMenu.Item
                                color="blue"
                                onClick={() => onEditClick(transaction)}
                              >
                                <EditIcon size={14} />
                                Edit
                              </DropdownMenu.Item>
                              <DropdownMenu.Item
                                color="red"
                                onClick={() => onDeleteClick(transaction)}
                              >
                                <TrashIcon size={14} />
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
