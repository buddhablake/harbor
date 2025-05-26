import { z } from "zod";

// Helper function to validate positive numbers
const positiveNumberString = (fieldName: string) =>
  z
    .string()
    .min(1, `💡 Please enter ${fieldName}`)
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) > 0,
      `✨ Please enter a valid positive number`
    )
    .refine(
      (val) => Number(val) <= 999999.99,
      `📊 Amount seems too large - please double check`
    );

// Helper function to validate description
const descriptionField = z
  .string()
  .min(1, "🎯 Help us remember - what was this for?")
  .max(100, "📝 Keep it under 100 characters for clarity")
  .transform((val) => val.trim());

// Helper function to validate date
const dateField = z
  .string()
  .min(1, "📅 Please select a date")
  .refine((val) => !isNaN(Date.parse(val)), "📅 Please enter a valid date")
  .refine(
    (val) => new Date(val) <= new Date(),
    "⏰ Date cannot be in the future"
  );

// Income categories
const incomeCategories = [
  "Salary",
  "Freelance",
  "Benefits",
  "Gifts",
  "Other Income",
] as const;

// Expense categories
const expenseCategories = [
  "Food & Dining",
  "Transportation",
  "Healthcare",
  "Sensory Items",
  "Therapy & Support",
  "Entertainment",
  "Shopping",
  "Bills & Utilities",
  "Personal Care",
  "Education",
  "Business Expenses",
] as const;

// Base transaction schema
const baseTransactionSchema = {
  amount: positiveNumberString("an amount"),
  description: descriptionField,
  date: dateField,
};

// Income transaction schema
export const incomeTransactionSchema = z.object({
  ...baseTransactionSchema,
  category: z.enum(incomeCategories, {
    errorMap: () => ({ message: "🎯 Please select an income category" }),
  }),
  type: z.literal("income"),
});

// Expense transaction schema
export const expenseTransactionSchema = z.object({
  ...baseTransactionSchema,
  category: z.enum(expenseCategories, {
    errorMap: () => ({ message: "🎯 Please select an expense category" }),
  }),
  type: z.literal("expense"),
});

// Edit transaction schema (dynamic category based on type)
export const editTransactionSchema = z.object({
  ...baseTransactionSchema,
  category: z.string().min(1, "🎯 Please select a category"),
  type: z.enum(["income", "expense"]),
});

// Settings schema
export const settingsSchema = z.object({
  theme: z.enum(["light", "dark", "system"], {
    errorMap: () => ({ message: "🎨 Please select a valid theme" }),
  }),
  currency: z.string().optional(),
  dateFormat: z.string().optional(),
  notifications: z.boolean().optional(),
  emailNotifications: z.boolean().optional(),
  budgetAlerts: z.boolean().optional(),
  lowBalanceAlerts: z.boolean().optional(),
  lowBalanceThreshold: z.number().optional(),
});

// TypeScript types
export type IncomeTransactionFormData = z.infer<typeof incomeTransactionSchema>;
export type ExpenseTransactionFormData = z.infer<
  typeof expenseTransactionSchema
>;
export type EditTransactionFormData = z.infer<typeof editTransactionSchema>;
export type SettingsFormData = z.infer<typeof settingsSchema>;

// Export category arrays for use in components
export { incomeCategories, expenseCategories };
