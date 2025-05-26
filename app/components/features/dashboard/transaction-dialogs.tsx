import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import {
  Dialog,
  Box,
  Text,
  Flex,
  Button,
  TextField,
  Select,
  Heading,
} from "@radix-ui/themes";
import { CheckIcon, CardStackIcon, CircleIcon } from "@radix-ui/react-icons";
import { Transaction } from "./types";
import {
  editTransactionSchema,
  EditTransactionFormData,
  expenseTransactionSchema,
  ExpenseTransactionFormData,
  incomeTransactionSchema,
  IncomeTransactionFormData,
  incomeCategories,
  expenseCategories,
} from "@/app/lib/validations/transaction-schemas";
import { FormField } from "@/app/components/ui/form-error";
import {
  useEditTransactionForm,
  useTransactionForm,
} from "@/app/hooks/use-transaction-form";
import {
  dateToLocalDateString,
  getTodayLocalDateString,
} from "@/app/lib/utils/date-utils";

interface TransactionDialogsProps {
  // Delete dialog props
  deleteDialogOpen: boolean;
  transactionToDelete: Transaction | null;
  isDeleting: boolean;
  onDeleteConfirm: () => void;
  onDeleteCancel: () => void;

  // Edit dialog props
  editDialogOpen: boolean;
  transactionToEdit: Transaction | null;
  onEditSuccess: () => void;
  onEditCancel: () => void;

  // Add income dialog props
  addIncomeDialogOpen: boolean;
  onAddIncomeCancel: () => void;
  onAddIncomeSuccess: () => void;

  // Add expense dialog props
  addExpenseDialogOpen: boolean;
  onAddExpenseCancel: () => void;
  onAddExpenseSuccess: () => void;
}

export function TransactionDialogs({
  deleteDialogOpen,
  transactionToDelete,
  isDeleting,
  onDeleteConfirm,
  onDeleteCancel,
  editDialogOpen,
  transactionToEdit,
  onEditSuccess,
  onEditCancel,
  addIncomeDialogOpen,
  onAddIncomeCancel,
  onAddIncomeSuccess,
  addExpenseDialogOpen,
  onAddExpenseCancel,
  onAddExpenseSuccess,
}: TransactionDialogsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Edit form setup
  const editForm = useForm<EditTransactionFormData>({
    resolver: zodResolver(editTransactionSchema),
  });

  const { isSubmitting: isEditing, handleSubmit: handleEditSubmit } =
    useEditTransactionForm({
      transactionId: transactionToEdit?.id || "",
      form: editForm,
      onSuccess: () => {
        onEditSuccess();
        editForm.reset();
      },
    });

  // Add income form setup
  const addIncomeForm = useForm<IncomeTransactionFormData>({
    resolver: zodResolver(incomeTransactionSchema),
    defaultValues: {
      amount: "",
      category: "Salary",
      description: "",
      date: getTodayLocalDateString(),
      type: "income",
    },
  });

  const { isSubmitting: isAddingIncome, handleSubmit: handleAddIncomeSubmit } =
    useTransactionForm({
      type: "income",
      form: addIncomeForm,
      onSuccess: () => {
        onAddIncomeSuccess();
        addIncomeForm.reset({
          amount: "",
          category: "Salary",
          description: "",
          date: getTodayLocalDateString(),
          type: "income",
        });
      },
    });

  // Add expense form setup
  const addExpenseForm = useForm<ExpenseTransactionFormData>({
    resolver: zodResolver(expenseTransactionSchema),
    defaultValues: {
      amount: "",
      category: "Food & Dining",
      description: "",
      date: getTodayLocalDateString(),
      type: "expense",
    },
  });

  const {
    isSubmitting: isAddingExpense,
    handleSubmit: handleAddExpenseSubmit,
  } = useTransactionForm({
    type: "expense",
    form: addExpenseForm,
    onSuccess: () => {
      onAddExpenseSuccess();
      addExpenseForm.reset({
        amount: "",
        category: "Food & Dining",
        description: "",
        date: getTodayLocalDateString(),
        type: "expense",
      });
    },
  });

  // Update edit form when transaction changes
  useEffect(() => {
    if (transactionToEdit && editDialogOpen) {
      const formData = {
        amount: transactionToEdit.amount.toString(),
        category: transactionToEdit.category.name,
        description: transactionToEdit.description,
        date: dateToLocalDateString(new Date(transactionToEdit.date)),
        type: transactionToEdit.type as "income" | "expense",
      };

      editForm.reset(formData);
    }
  }, [transactionToEdit, editDialogOpen, editForm]);

  const onEditSubmit = (data: EditTransactionFormData) => {
    handleEditSubmit(data);
  };

  const onAddIncomeSubmit = (data: IncomeTransactionFormData) => {
    handleAddIncomeSubmit(data);
  };

  const onAddExpenseSubmit = (data: ExpenseTransactionFormData) => {
    handleAddExpenseSubmit(data);
  };

  const handleEditCancel = () => {
    editForm.reset();
    onEditCancel();
  };

  const handleAddIncomeCancel = () => {
    addIncomeForm.reset();
    onAddIncomeCancel();
  };

  const handleAddExpenseCancel = () => {
    addExpenseForm.reset();
    onAddExpenseCancel();
  };

  const currentType = editForm.watch("type");
  const currentCategories =
    currentType === "expense" ? expenseCategories : incomeCategories;

  return (
    <>
      {/* Delete Transaction Dialog */}
      <Dialog.Root open={deleteDialogOpen} onOpenChange={onDeleteCancel}>
        <Dialog.Content maxWidth="450px">
          <Dialog.Title>Delete Transaction</Dialog.Title>
          <Dialog.Description>
            Are you sure you want to delete this transaction?
          </Dialog.Description>

          <Box mt="4">
            {transactionToDelete && (
              <Box mb="4">
                <Text size="2" weight="medium">
                  {transactionToDelete.description} -{" "}
                  {formatCurrency(transactionToDelete.amount)}
                </Text>
              </Box>
            )}
            <Text size="2" color="red">
              This action cannot be undone.
            </Text>
          </Box>

          <Flex gap="3" mt="4" justify="end">
            <Dialog.Close>
              <Button variant="soft" color="gray">
                Cancel
              </Button>
            </Dialog.Close>
            <Button
              variant="solid"
              color="red"
              onClick={onDeleteConfirm}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </Flex>
        </Dialog.Content>
      </Dialog.Root>

      {/* Edit Transaction Dialog */}
      <Dialog.Root open={editDialogOpen} onOpenChange={handleEditCancel}>
        <Dialog.Content maxWidth="500px">
          <Dialog.Title>Edit Transaction</Dialog.Title>
          <Dialog.Description>
            Update the details of this transaction.
          </Dialog.Description>

          <Box asChild>
            <form onSubmit={editForm.handleSubmit(onEditSubmit)}>
              <Flex direction="column" gap="4" mt="4">
                {/* Amount */}
                <FormField
                  label="Amount"
                  error={editForm.formState.errors.amount}
                >
                  <TextField.Root
                    size="3"
                    placeholder="0.00"
                    {...editForm.register("amount")}
                  >
                    <TextField.Slot>$</TextField.Slot>
                  </TextField.Root>
                </FormField>

                {/* Category */}
                <FormField
                  label="Category"
                  error={editForm.formState.errors.category}
                >
                  <Controller
                    name="category"
                    control={editForm.control}
                    render={({ field }) => (
                      <Select.Root
                        value={field.value || ""}
                        onValueChange={field.onChange}
                        size="3"
                      >
                        <Select.Trigger />
                        <Select.Content>
                          {currentCategories.map((category) => (
                            <Select.Item key={category} value={category}>
                              {currentType === "expense" ? (
                                <>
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
                                </>
                              ) : (
                                <>
                                  {category === "Salary" && "💰 Salary"}
                                  {category === "Freelance" && "💻 Freelance"}
                                  {category === "Benefits" && "🛡️ Benefits"}
                                  {category === "Gifts" && "🎁 Gifts"}
                                  {category === "Other Income" &&
                                    "💵 Other Income"}
                                </>
                              )}
                            </Select.Item>
                          ))}
                        </Select.Content>
                      </Select.Root>
                    )}
                  />
                </FormField>

                {/* Description */}
                <FormField
                  label="Description"
                  error={editForm.formState.errors.description}
                >
                  <TextField.Root
                    size="3"
                    placeholder="What was this for?"
                    {...editForm.register("description")}
                  />
                </FormField>

                {/* Date */}
                <FormField label="Date" error={editForm.formState.errors.date}>
                  <TextField.Root
                    size="3"
                    type="date"
                    {...editForm.register("date")}
                  />
                </FormField>

                {/* Root error */}
                {editForm.formState.errors.root && (
                  <Box>
                    <Text size="2" color="red" weight="medium">
                      {editForm.formState.errors.root.message}
                    </Text>
                  </Box>
                )}
              </Flex>

              <Flex gap="3" mt="6" justify="end">
                <Dialog.Close>
                  <Button type="button" variant="soft" color="gray">
                    Cancel
                  </Button>
                </Dialog.Close>
                <Button type="submit" variant="solid" disabled={isEditing}>
                  {isEditing ? "Saving..." : "Save Changes"}
                </Button>
              </Flex>
            </form>
          </Box>
        </Dialog.Content>
      </Dialog.Root>

      {/* Add Income Dialog */}
      <Dialog.Root
        open={addIncomeDialogOpen}
        onOpenChange={handleAddIncomeCancel}
      >
        <Dialog.Content maxWidth="500px">
          <Flex direction="column" gap="3" align="center" mb="4">
            <CircleIcon color="green" />
            <Dialog.Title>Add Money Coming In</Dialog.Title>
            <Dialog.Description>
              Record money that comes into your accounts like paychecks, gifts,
              or payments.
            </Dialog.Description>
          </Flex>

          <Box asChild>
            <form onSubmit={addIncomeForm.handleSubmit(onAddIncomeSubmit)}>
              <Flex direction="column" gap="4">
                {/* Amount */}
                <FormField
                  label="How much money did you receive?"
                  error={addIncomeForm.formState.errors.amount}
                  helpText="💡 Enter just the number. For example: 1200 for $1,200"
                >
                  <TextField.Root
                    size="3"
                    placeholder="0.00"
                    {...addIncomeForm.register("amount")}
                  >
                    <TextField.Slot>$</TextField.Slot>
                  </TextField.Root>
                </FormField>

                {/* Category */}
                <FormField
                  label="What type of income is this?"
                  error={addIncomeForm.formState.errors.category}
                  helpText="💡 This helps you understand where your money comes from"
                >
                  <Controller
                    name="category"
                    control={addIncomeForm.control}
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
                              {category === "Other Income" && "➕ Other Income"}
                            </Select.Item>
                          ))}
                        </Select.Content>
                      </Select.Root>
                    )}
                  />
                </FormField>

                {/* Description */}
                <FormField
                  label="What should we call this?"
                  error={addIncomeForm.formState.errors.description}
                  helpText="💡 Give it a name so you remember what it was. Examples: 'December paycheck', 'Birthday money from mom'"
                >
                  <TextField.Root
                    size="3"
                    placeholder="December paycheck"
                    {...addIncomeForm.register("description")}
                  />
                </FormField>

                {/* Date */}
                <FormField
                  label="When did you receive this money?"
                  error={addIncomeForm.formState.errors.date}
                  helpText="💡 Usually this is today, but you can pick a different date if needed"
                >
                  <TextField.Root
                    size="3"
                    type="date"
                    {...addIncomeForm.register("date")}
                  />
                </FormField>

                {/* Root error */}
                {addIncomeForm.formState.errors.root && (
                  <Box>
                    <Text size="2" color="red" weight="medium">
                      {addIncomeForm.formState.errors.root.message}
                    </Text>
                  </Box>
                )}
              </Flex>

              <Flex gap="3" mt="6" justify="end">
                <Dialog.Close>
                  <Button type="button" variant="soft" color="gray">
                    Cancel
                  </Button>
                </Dialog.Close>
                <Button type="submit" variant="solid" disabled={isAddingIncome}>
                  <CheckIcon />
                  {isAddingIncome ? "Adding..." : "Add This Income"}
                </Button>
              </Flex>
            </form>
          </Box>
        </Dialog.Content>
      </Dialog.Root>

      {/* Add Expense Dialog */}
      <Dialog.Root
        open={addExpenseDialogOpen}
        onOpenChange={handleAddExpenseCancel}
      >
        <Dialog.Content maxWidth="500px">
          <Flex direction="column" gap="3" align="center" mb="4">
            <CardStackIcon color="red" />
            <Dialog.Title>Record Money Spent</Dialog.Title>
            <Dialog.Description>
              Record money that goes out of your accounts to track your
              spending.
            </Dialog.Description>
          </Flex>

          <Box asChild>
            <form onSubmit={addExpenseForm.handleSubmit(onAddExpenseSubmit)}>
              <Flex direction="column" gap="4">
                {/* Amount */}
                <FormField
                  label="How much money did you spend?"
                  error={addExpenseForm.formState.errors.amount}
                  helpText="💡 Enter just the number. For example: 25.50 for $25.50"
                >
                  <TextField.Root
                    size="3"
                    placeholder="0.00"
                    {...addExpenseForm.register("amount")}
                  >
                    <TextField.Slot>$</TextField.Slot>
                  </TextField.Root>
                </FormField>

                {/* Category */}
                <FormField
                  label="What category does this expense fit into?"
                  error={addExpenseForm.formState.errors.category}
                  helpText="💡 This helps you see patterns in your spending"
                >
                  <Controller
                    name="category"
                    control={addExpenseForm.control}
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

                {/* Description */}
                <FormField
                  label="What should we call this expense?"
                  error={addExpenseForm.formState.errors.description}
                  helpText="💡 Give it a name so you remember what it was. Examples: 'Lunch at cafe', 'Gas for car'"
                >
                  <TextField.Root
                    size="3"
                    placeholder="Lunch at cafe"
                    {...addExpenseForm.register("description")}
                  />
                </FormField>

                {/* Date */}
                <FormField
                  label="When did you spend this money?"
                  error={addExpenseForm.formState.errors.date}
                  helpText="💡 Usually this is today, but you can pick a different date if needed"
                >
                  <TextField.Root
                    size="3"
                    type="date"
                    {...addExpenseForm.register("date")}
                  />
                </FormField>

                {/* Root error */}
                {addExpenseForm.formState.errors.root && (
                  <Box>
                    <Text size="2" color="red" weight="medium">
                      {addExpenseForm.formState.errors.root.message}
                    </Text>
                  </Box>
                )}
              </Flex>

              <Flex gap="3" mt="6" justify="end">
                <Dialog.Close>
                  <Button type="button" variant="soft" color="gray">
                    Cancel
                  </Button>
                </Dialog.Close>
                <Button
                  type="submit"
                  variant="solid"
                  disabled={isAddingExpense}
                >
                  <CheckIcon />
                  {isAddingExpense ? "Adding..." : "Add This Expense"}
                </Button>
              </Flex>
            </form>
          </Box>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}
