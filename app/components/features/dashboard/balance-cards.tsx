import { Grid, Box, Card, Flex, Text, Heading } from "@radix-ui/themes";
import {
  TriangleUpIcon,
  TriangleDownIcon,
  CircleIcon,
} from "@radix-ui/react-icons";
import { BalanceData, TransactionData } from "./types";

interface BalanceCardsProps {
  balanceData: BalanceData | null;
  transactionData: TransactionData | null;
  isLoading: boolean;
}

export function BalanceCards({
  balanceData,
  transactionData,
  isLoading,
}: BalanceCardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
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
    <Grid columns={{ initial: "1", md: "3" }} gap="4" width="100%">
      {/* Current Balance Card */}
      <Box>
        <Card>
          <Flex direction="column" gap="3" p="4">
            <Flex align="center" gap="2">
              <CircleIcon color="gray" />
              <Text size="2" weight="medium" color="gray">
                Current Balance
              </Text>
            </Flex>

            {isLoading ? (
              <Text size="2" color="gray">
                Loading...
              </Text>
            ) : balanceData ? (
              <>
                <Heading size="6" color={getBalanceMessage(balanceData).color}>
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
            ) : (
              <Text size="2" color="red">
                Failed to load balance
              </Text>
            )}
          </Flex>
        </Card>
      </Box>

      {/* Total Income Card */}
      <Box>
        <Card>
          <Flex direction="column" gap="3" p="4">
            <Flex align="center" gap="2">
              <TriangleUpIcon color="green" />
              <Text size="2" weight="medium" color="gray">
                Total Income
              </Text>
            </Flex>

            {isLoading ? (
              <Text size="2" color="gray">
                Loading...
              </Text>
            ) : balanceData ? (
              <>
                <Heading size="6" color="green">
                  {formatCurrency(balanceData.totalIncome)}
                </Heading>

                <Text size="2" color="gray">
                  {transactionData?.income.length || 0} income entries
                </Text>
              </>
            ) : (
              <Text size="2" color="red">
                Failed to load income
              </Text>
            )}
          </Flex>
        </Card>
      </Box>

      {/* Total Expenses Card */}
      <Box>
        <Card>
          <Flex direction="column" gap="3" p="4">
            <Flex align="center" gap="2">
              <TriangleDownIcon color="red" />
              <Text size="2" weight="medium" color="gray">
                Total Expenses
              </Text>
            </Flex>

            {isLoading ? (
              <Text size="2" color="gray">
                Loading...
              </Text>
            ) : balanceData ? (
              <>
                <Heading size="6" color="red">
                  {formatCurrency(balanceData.totalExpenses)}
                </Heading>

                <Text size="2" color="gray">
                  {transactionData?.expenses.length || 0} expense entries
                </Text>
              </>
            ) : (
              <Text size="2" color="red">
                Failed to load expenses
              </Text>
            )}
          </Flex>
        </Card>
      </Box>
    </Grid>
  );
}
