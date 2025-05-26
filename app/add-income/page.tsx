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
  Box,
} from "@radix-ui/themes";
import { ArrowLeftIcon, DollarSignIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import {
  incomeTransactionSchema,
  IncomeTransactionFormData,
  incomeCategories,
} from "@/app/lib/validations/transaction-schemas";
import { FormField } from "@/app/components/ui/form-error";
import { useTransactionForm } from "@/app/hooks/use-transaction-form";
import { getTodayLocalDateString } from "@/app/lib/utils/date-utils";

export default function AddIncome() {
  const form = useForm<IncomeTransactionFormData>({
    resolver: zodResolver(incomeTransactionSchema),
    defaultValues: {
      amount: "",
      category: "Salary",
      description: "",
      date: getTodayLocalDateString(),
      type: "income",
    },
  });

  const { isSubmitting, handleSubmit } = useTransactionForm({
    type: "income",
    form,
  });

  const onSubmit = (data: IncomeTransactionFormData) => {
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
                  <FormField
                    label="How much money did you receive?"
                    stepNumber={1}
                    stepColor="blue"
                    error={form.formState.errors.amount}
                    helpText="💡 Enter just the number. For example: 1200 for $1,200"
                  >
                    <TextField.Root
                      size="3"
                      placeholder="0.00"
                      {...form.register("amount")}
                    >
                      <TextField.Slot>$</TextField.Slot>
                    </TextField.Root>
                  </FormField>

                  {/* Step 2: What kind of income */}
                  <FormField
                    label="What type of income is this?"
                    stepNumber={2}
                    stepColor="blue"
                    error={form.formState.errors.category}
                    helpText="💡 This helps you understand where your money comes from"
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
                            {incomeCategories.map((category) => (
                              <Select.Item key={category} value={category}>
                                {category === "Salary" &&
                                  "💼 Salary (Regular job paycheck)"}
                                {category === "Freelance" &&
                                  "💻 Freelance (Project work)"}
                                {category === "Benefits" &&
                                  "🛡️ Benefits (Government assistance)"}
                                {category === "Gifts" &&
                                  "🎁 Gifts (Money from family/friends)"}
                                {category === "Other Income" &&
                                  "➕ Other Income"}
                              </Select.Item>
                            ))}
                          </Select.Content>
                        </Select.Root>
                      )}
                    />
                  </FormField>

                  {/* Step 3: Description */}
                  <FormField
                    label="What should we call this?"
                    stepNumber={3}
                    stepColor="blue"
                    error={form.formState.errors.description}
                    helpText="💡 Give it a name so you remember what it was. Examples: 'December paycheck', 'Birthday money from mom'"
                  >
                    <TextField.Root
                      size="3"
                      placeholder="December paycheck"
                      {...form.register("description")}
                    />
                  </FormField>

                  {/* Step 4: When */}
                  <FormField
                    label="When did you receive this money?"
                    stepNumber={4}
                    stepColor="blue"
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
                      {isSubmitting ? "Adding..." : "Add This Income"}
                    </Button>
                  </Box>
                </Flex>

                {/* Educational note */}
                <Card variant="surface">
                  <Flex p="3">
                    <Text size="2" color="gray">
                      💡 <strong>Why track income?</strong> Knowing exactly how
                      much money comes in helps you plan your spending and see
                      if you're earning enough to cover your expenses.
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
