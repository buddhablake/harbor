"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Flex,
  Heading,
  Text,
  Card,
  Button,
  TextField,
  Select,
  Box,
} from "@radix-ui/themes";
import { ArrowLeftIcon, DollarSignIcon, CheckIcon } from "lucide-react";
import Link from "next/link";

export default function AddIncome() {
  const router = useRouter();
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Salary");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!amount || !description) {
      alert("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          description,
          type: "income",
          categoryName: category,
          date,
        }),
      });

      if (response.ok) {
        router.push("/success?type=income&amount=" + amount);
      } else {
        alert("Failed to add income. Please try again.");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container size="3" p="4">
      <Box asChild>
        <form onSubmit={handleSubmit}>
          <Flex direction="column" gap="6">
            {/* Header with back button */}
            <Flex align="center" gap="3">
              <Link href="/">
                <Button type="button" variant="ghost" size="2">
                  <ArrowLeftIcon size={16} />
                  Back to Dashboard
                </Button>
              </Link>
            </Flex>

            {/* Main Card */}
            <Card size="3">
              <Flex direction="column" gap="6" p="4">
                {/* Title and explanation */}
                <Flex direction="column" gap="3" align="center">
                  <Flex
                    align="center"
                    justify="center"
                    width="64px"
                    height="64px"
                  >
                    <DollarSignIcon size={32} color="green" />
                  </Flex>
                  <Heading size="6" align="center">
                    Add Money Coming In
                  </Heading>
                  <Box maxWidth="400px">
                    <Text size="3" color="gray" align="center">
                      This is where you record money that comes into your
                      accounts. This could be your paycheck, money from family,
                      or payment for work you did.
                    </Text>
                  </Box>
                </Flex>

                {/* Step-by-step form */}
                <Flex direction="column" gap="5">
                  {/* Step 1: Amount */}
                  <Box>
                    <Flex align="center" gap="2" mb="2">
                      <Flex
                        align="center"
                        justify="center"
                        width="24px"
                        height="24px"
                      >
                        <Text size="1" weight="bold" color="blue">
                          1
                        </Text>
                      </Flex>
                      <Text weight="medium">
                        How much money did you receive?
                      </Text>
                    </Flex>
                    <TextField.Root
                      size="3"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                    >
                      <TextField.Slot>$</TextField.Slot>
                    </TextField.Root>
                    <Text size="2" color="gray" mt="1">
                      💡 Enter just the number. For example: 1200 for $1,200
                    </Text>
                  </Box>

                  {/* Step 2: What kind of income */}
                  <Box>
                    <Flex align="center" gap="2" mb="2">
                      <Flex
                        align="center"
                        justify="center"
                        width="24px"
                        height="24px"
                      >
                        <Text size="1" weight="bold" color="blue">
                          2
                        </Text>
                      </Flex>
                      <Text weight="medium">What type of income is this?</Text>
                    </Flex>
                    <Select.Root
                      value={category}
                      onValueChange={setCategory}
                      size="3"
                    >
                      <Select.Trigger />
                      <Select.Content>
                        <Select.Item value="Salary">
                          💼 Salary (Regular job paycheck)
                        </Select.Item>
                        <Select.Item value="Freelance">
                          💻 Freelance (Project work)
                        </Select.Item>
                        <Select.Item value="Benefits">
                          🛡️ Benefits (Government assistance)
                        </Select.Item>
                        <Select.Item value="Gifts">
                          🎁 Gifts (Money from family/friends)
                        </Select.Item>
                        <Select.Item value="Other Income">
                          ➕ Other Income
                        </Select.Item>
                      </Select.Content>
                    </Select.Root>
                    <Text size="2" color="gray" mt="1">
                      💡 This helps you understand where your money comes from
                    </Text>
                  </Box>

                  {/* Step 3: Description */}
                  <Box>
                    <Flex align="center" gap="2" mb="2">
                      <Flex
                        align="center"
                        justify="center"
                        width="24px"
                        height="24px"
                      >
                        <Text size="1" weight="bold" color="blue">
                          3
                        </Text>
                      </Flex>
                      <Text weight="medium">What should we call this?</Text>
                    </Flex>
                    <TextField.Root
                      size="3"
                      placeholder="December paycheck"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                    <Text size="2" color="gray" mt="1">
                      💡 Give it a name so you remember what it was. Examples:
                      "December paycheck", "Birthday money from mom"
                    </Text>
                  </Box>

                  {/* Step 4: When */}
                  <Box>
                    <Flex align="center" gap="2" mb="2">
                      <Flex
                        align="center"
                        justify="center"
                        width="24px"
                        height="24px"
                      >
                        <Text size="1" weight="bold" color="blue">
                          4
                        </Text>
                      </Flex>
                      <Text weight="medium">
                        When did you receive this money?
                      </Text>
                    </Flex>
                    <TextField.Root
                      size="3"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                    <Text size="2" color="gray" mt="1">
                      💡 Usually this is today, but you can pick a different
                      date if needed
                    </Text>
                  </Box>
                </Flex>

                {/* Action buttons */}
                <Flex gap="3" justify="center" mt="4">
                  <Link href="/">
                    <Button type="button" variant="soft" size="3" color="gray">
                      Cancel
                    </Button>
                  </Link>
                  <Box minWidth="120px">
                    <Button type="submit" size="3" disabled={isSubmitting}>
                      <CheckIcon size={16} />
                      {isSubmitting ? "Adding..." : "Add This Income"}
                    </Button>
                  </Box>
                </Flex>

                {/* Educational note */}
                <Card variant="surface">
                  <Flex p="4">
                    <Text size="2" color="blue">
                      <strong>Why track income?</strong> Knowing exactly how
                      much money comes in helps you plan how much you can spend.
                      It also helps you see patterns, like if your income
                      changes from month to month.
                    </Text>
                  </Flex>
                </Card>
              </Flex>
            </Card>
          </Flex>
        </form>
      </Box>
    </Container>
  );
}
