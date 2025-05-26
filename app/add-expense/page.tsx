"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
  CreditCardIcon,
} from "lucide-react";
import Link from "next/link";
import {
  expenseTransactionSchema,
  ExpenseTransactionFormData,
  expenseCategories,
} from "@/app/lib/validations/transaction-schemas";
import { FormField } from "@/app/components/ui/form-error";
import { useTransactionForm } from "@/app/hooks/use-transaction-form";
import { getTodayLocalDateString } from "@/app/lib/utils/date-utils";

export default function AddExpense() {
  const form = useForm<ExpenseTransactionFormData>({
    resolver: zodResolver(expenseTransactionSchema),
    defaultValues: {
      amount: "",
      category: "Food & Dining",
      description: "",
      date: getTodayLocalDateString(),
      type: "expense",
    },
  });

  const { isSubmitting, handleSubmit } = useTransactionForm({
    type: "expense",
    form,
  });

  const onSubmit = (data: ExpenseTransactionFormData) => {
    handleSubmit(data);
  };

  return (
    <Container size="3" p="4">
      <Box asChild>
        <form onSubmit={form.handleSubmit(onSubmit)}>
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
                    <CreditCardIcon size={32} color="red" />
                  </Flex>
                  <Heading size="6" align="center">
                    Record Money Spent
                  </Heading>
                  <Box maxWidth="400px">
                    <Text size="3" color="gray" align="center">
                      This is where you record money that goes out of your
                      accounts. This helps you see where your money is going and
                      make better spending decisions.
                    </Text>
                  </Box>
                </Flex>

                {/* Step-by-step form */}
                <Flex direction="column" gap="5">
                  {/* Step 1: Amount */}
                  <FormField
                    label="How much money did you spend?"
                    stepNumber={1}
                    stepColor="red"
                    error={form.formState.errors.amount}
                    helpText="💡 Enter just the number. For example: 25.50 for $25.50"
                  >
                    <TextField.Root
                      size="3"
                      placeholder="0.00"
                      {...form.register("amount")}
                    >
                      <TextField.Slot>$</TextField.Slot>
                    </TextField.Root>
                  </FormField>

                  {/* Step 2: What kind of expense */}
                  <FormField
                    label="What category does this expense fit into?"
                    stepNumber={2}
                    stepColor="red"
                    error={form.formState.errors.category}
                    helpText="💡 This helps you see patterns in your spending"
                  >
                    <Controller
                      name="category"
                      control={form.control}
                      render={({ field }) => (
                        <Select.Root
                          value={field.value}
                          onValueChange={field.onChange}
                          size="3"
                        >
                          <Select.Trigger />
                          <Select.Content>
                            {expenseCategories.map((category) => (
                              <Select.Item key={category} value={category}>
                                {category === "Food & Dining" &&
                                  "🍽️ Food & Dining"}
                                {category === "Transportation" &&
                                  "🚗 Transportation"}
                                {category === "Healthcare" && "❤️ Healthcare"}
                                {category === "Sensory Items" &&
                                  "🎧 Sensory Items"}
                                {category === "Therapy & Support" &&
                                  "🤝 Therapy & Support"}
                                {category === "Entertainment" &&
                                  "🎮 Entertainment"}
                                {category === "Shopping" && "🛍️ Shopping"}
                                {category === "Bills & Utilities" &&
                                  "📄 Bills & Utilities"}
                                {category === "Personal Care" &&
                                  "✨ Personal Care"}
                                {category === "Education" && "📚 Education"}
                                {category === "Business Expenses" &&
                                  "💼 Business Expenses"}
                              </Select.Item>
                            ))}
                          </Select.Content>
                        </Select.Root>
                      )}
                    />
                  </FormField>

                  {/* Step 3: Description */}
                  <FormField
                    label="What should we call this expense?"
                    stepNumber={3}
                    stepColor="red"
                    error={form.formState.errors.description}
                    helpText="💡 Give it a name so you remember what it was. Examples: 'Lunch at cafe', 'Gas for car'"
                  >
                    <TextField.Root
                      size="3"
                      placeholder="Lunch at cafe"
                      {...form.register("description")}
                    />
                  </FormField>

                  {/* Step 4: When */}
                  <FormField
                    label="When did you spend this money?"
                    stepNumber={4}
                    stepColor="red"
                    error={form.formState.errors.date}
                    helpText="💡 Usually this is today, but you can pick a different date if needed"
                  >
                    <TextField.Root
                      size="3"
                      type="date"
                      {...form.register("date")}
                    />
                  </FormField>
                </Flex>

                {/* Root error (server errors) */}
                {form.formState.errors.root && (
                  <Box>
                    <Text size="2" color="red" weight="medium">
                      {form.formState.errors.root.message}
                    </Text>
                  </Box>
                )}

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
                  <Callout.Root color="orange" variant="surface">
                    <Callout.Text>
                      💡 <strong>Sensory Items:</strong> Things that help with
                      sensory needs like noise-canceling headphones, fidget
                      toys, or weighted blankets.
                    </Callout.Text>
                  </Callout.Root>

                  <Callout.Root color="blue" variant="surface">
                    <Callout.Text>
                      🤝 <strong>Therapy & Support:</strong> Costs for therapy
                      sessions, support groups, or specialized services.
                    </Callout.Text>
                  </Callout.Root>

                  <Card variant="surface">
                    <Flex p="3">
                      <Text size="2" color="gray">
                        💡 <strong>Why track expenses?</strong> Understanding
                        where your money goes helps you make informed decisions
                        and ensures you have enough for the things that matter
                        most to you.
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
