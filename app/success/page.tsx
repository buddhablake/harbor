"use client";

import { useSearchParams } from "next/navigation";
import {
  Container,
  Flex,
  Heading,
  Text,
  Card,
  Button,
  Box,
} from "@radix-ui/themes";
import { CheckCircleIcon, HomeIcon } from "lucide-react";
import Link from "next/link";

export default function Success() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type");
  const amount = searchParams.get("amount");

  const isIncome = type === "income";

  return (
    <Container size="3" p="4">
      <Flex direction="column" gap="6" align="center">
        {/* Success Icon */}
        <Flex align="center" justify="center" width="96px" height="96px">
          <CheckCircleIcon size={48} color="green" />
        </Flex>

        {/* Success Message */}
        <Box maxWidth="400px">
          <Card size="3">
            <Flex direction="column" gap="4" align="center" p="6">
              <Heading size="6" align="center" color="green">
                🎉 Great job!
              </Heading>

              <Text size="4" align="center">
                You successfully added <strong>${amount}</strong> as{" "}
                {isIncome ? "income" : "an expense"}!
              </Text>

              <Box width="100%">
                <Card variant="surface">
                  <Flex p="4">
                    <Text size="3" color="green" align="center">
                      {isIncome
                        ? "💰 This money has been recorded as coming into your account. You're building a clear picture of your income!"
                        : "📝 This expense has been recorded. You're building awareness of where your money goes!"}
                    </Text>
                  </Flex>
                </Card>
              </Box>

              <Text size="3" color="gray" align="center">
                Every transaction you track helps you understand your money
                better. You're doing great! 👏
              </Text>

              <Box width="100%">
                <Link href="/">
                  <Button size="3">
                    <HomeIcon size={16} />
                    Back to Dashboard
                  </Button>
                </Link>
              </Box>
            </Flex>
          </Card>
        </Box>

        {/* Encouragement */}
        <Box maxWidth="400px">
          <Card variant="surface">
            <Flex p="4">
              <Text size="2" color="blue" align="center">
                💡 <strong>What's next?</strong> Try adding another transaction
                to keep building your financial picture. The more you track, the
                clearer your money patterns become.
              </Text>
            </Flex>
          </Card>
        </Box>
      </Flex>
    </Container>
  );
}
