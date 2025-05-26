import { Card, Flex, Text } from "@radix-ui/themes";

interface EmptyStateProps {
  isLoading: boolean;
  hasTransactions: boolean;
}

export function EmptyState({ isLoading, hasTransactions }: EmptyStateProps) {
  if (isLoading || hasTransactions) {
    return null;
  }

  return (
    <Card variant="surface">
      <Flex p="4" align="center" justify="center">
        <Text size="3" color="blue" align="center">
          💡 Click "Add Transaction" in the top right to start tracking your
          money!
        </Text>
      </Flex>
    </Card>
  );
}
