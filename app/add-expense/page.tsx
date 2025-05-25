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
  Callout,
  Box,
} from "@radix-ui/themes";
import {
  ArrowLeftIcon,
  TrendingDownIcon,
  CheckIcon,
  AlertCircleIcon,
  InfoIcon,
} from "lucide-react";
import Link from "next/link";

export default function AddExpense() {
  const router = useRouter();
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food & Dining");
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
          type: "expense",
          categoryName: category,
          date,
        }),
      });

      if (response.ok) {
        router.push("/success?type=expense&amount=" + amount);
      } else {
        alert("Failed to add expense. Please try again.");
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
                    <TrendingDownIcon size={32} color="red" />
                  </Flex>
                  <Heading size="6" align="center">
                    Add Money Going Out
                  </Heading>
                  <Box maxWidth="400px">
                    <Text size="3" color="gray" align="center">
                      This is where you record money you spent. This helps you
                      understand where your money goes and make better decisions
                      about spending.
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
                        <Text size="1" weight="bold" color="red">
                          1
                        </Text>
                      </Flex>
                      <Text weight="medium">How much money did you spend?</Text>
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
                      💡 Enter just the number. For example: 25.50 for $25.50
                    </Text>
                  </Box>

                  {/* Step 2: What category */}
                  <Box>
                    <Flex align="center" gap="2" mb="2">
                      <Flex
                        align="center"
                        justify="center"
                        width="24px"
                        height="24px"
                      >
                        <Text size="1" weight="bold" color="red">
                          2
                        </Text>
                      </Flex>
                      <Text weight="medium">What did you spend money on?</Text>
                    </Flex>
                    <Select.Root
                      value={category}
                      onValueChange={setCategory}
                      size="3"
                    >
                      <Select.Trigger />
                      <Select.Content>
                        <Select.Item value="Food & Dining">
                          🍽️ Food & Dining (Groceries, restaurants, snacks)
                        </Select.Item>
                        <Select.Item value="Transportation">
                          🚗 Transportation (Gas, bus, uber, parking)
                        </Select.Item>
                        <Select.Item value="Healthcare">
                          ❤️ Healthcare (Doctor, medicine, therapy)
                        </Select.Item>
                        <Select.Item value="Sensory Items">
                          🎧 Sensory Items (Headphones, fidgets, comfort items)
                        </Select.Item>
                        <Select.Item value="Therapy & Support">
                          🤝 Therapy & Support (Counseling, ABA, OT)
                        </Select.Item>
                        <Select.Item value="Entertainment">
                          🎮 Entertainment (Games, movies, hobbies)
                        </Select.Item>
                        <Select.Item value="Shopping">
                          🛍️ Shopping (Clothes, household items)
                        </Select.Item>
                        <Select.Item value="Bills & Utilities">
                          📄 Bills & Utilities (Rent, phone, internet)
                        </Select.Item>
                        <Select.Item value="Personal Care">
                          ✨ Personal Care (Haircut, toiletries)
                        </Select.Item>
                        <Select.Item value="Education">
                          📚 Education (Books, courses, supplies)
                        </Select.Item>
                      </Select.Content>
                    </Select.Root>

                    {/* Category explanations */}
                    <Card variant="surface" mt="2">
                      <Flex p="3">
                        <Text size="2" color="gray">
                          <InfoIcon size={14} />
                          <strong>Not sure which category?</strong> Pick the one
                          that feels closest. Food & Dining is the most common
                          for daily purchases.
                        </Text>
                      </Flex>
                    </Card>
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
                        <Text size="1" weight="bold" color="red">
                          3
                        </Text>
                      </Flex>
                      <Text weight="medium">What did you buy?</Text>
                    </Flex>
                    <TextField.Root
                      size="3"
                      placeholder="Lunch at McDonald's"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                    <Text size="2" color="gray" mt="1">
                      💡 Be specific so you remember later. Examples: "Groceries
                      at Walmart", "Coffee at Starbucks", "New headphones"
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
                        <Text size="1" weight="bold" color="red">
                          4
                        </Text>
                      </Flex>
                      <Text weight="medium">
                        When did you spend this money?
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
                      date if you're catching up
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
                      {isSubmitting ? "Adding..." : "Add This Expense"}
                    </Button>
                  </Box>
                </Flex>

                {/* Educational notes */}
                <Flex direction="column" gap="3">
                  <Card variant="surface">
                    <Flex p="4">
                      <Text size="2" color="blue">
                        <strong>Why track expenses?</strong> When you know where
                        your money goes, you can make better choices. You might
                        discover you spend more on coffee than you thought, or
                        that you're doing great with groceries!
                      </Text>
                    </Flex>
                  </Card>

                  <Card variant="surface">
                    <Flex p="4">
                      <Text size="2" color="green">
                        <strong>Good job tracking!</strong> Every expense you
                        record helps you understand your spending better. Even
                        small purchases like a $3 coffee add up over time.
                      </Text>
                    </Flex>
                  </Card>
                </Flex>
              </Flex>
            </Card>
          </Flex>
        </form>
      </Box>
    </Container>
  );
}
