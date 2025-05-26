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
} from "@radix-ui/themes";
import { Transaction } from "./types";
import {
  editTransactionSchema,
  EditTransactionFormData,
  incomeCategories,
  expenseCategories,
} from "@/app/lib/validations/transaction-schemas";
import { FormField } from "@/app/components/ui/form-error";
import { useEditTransactionForm } from "@/app/hooks/use-transaction-form";
import { dateToLocalDateString } from "@/app/lib/utils/date-utils";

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
    // mode: "onChange", // Temporarily remove to test
    // Remove default values to prevent conflicts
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

  // Update form when transaction changes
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

  const handleEditCancel = () => {
    editForm.reset();
    onEditCancel();
  };

  const currentType = editForm.watch("type");
  const currentCategories =
    currentType === "expense" ? expenseCategories : incomeCategories;

  return (
    <>
      {/* Delete Transaction Dialog */}
      <Dialog.Root open={deleteDialogOpen} onOpenChange={onDeleteCancel}>
        <Dialog.Content style={{ maxWidth: 450 }}>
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
        <Dialog.Content style={{ maxWidth: 500 }}>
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

                {/* Category - Using Controller for proper integration */}
                <FormField
                  label="Category"
                  error={editForm.formState.errors.category}
                >
                  <Controller
                    name="category"
                    control={editForm.control}
                    rules={{ required: false }}
                    render={({ field, fieldState }) => {
                      return (
                        <Select.Root
                          value={field.value || ""}
                          onValueChange={(value) => {
                            field.onChange(value);
                          }}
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
                                    {category === "Healthcare" &&
                                      "❤️ Healthcare"}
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
                      );
                    }}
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

                {/* Root error (server errors) */}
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
    </>
  );
}
