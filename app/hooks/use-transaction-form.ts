import { useState } from "react";
import { useRouter } from "next/navigation";
import { UseFormReturn } from "react-hook-form";
import { useToast } from "@/app/hooks/use-toast";

interface UseTransactionFormProps {
  type: "income" | "expense";
  form: UseFormReturn<any>;
  onSuccess?: () => void;
}

interface UseTransactionFormReturn {
  isSubmitting: boolean;
  handleSubmit: (data: any) => Promise<void>;
}

export function useTransactionForm({
  type,
  form,
  onSuccess,
}: UseTransactionFormProps): UseTransactionFormReturn {
  const router = useRouter();
  const { showSuccess } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          type,
        }),
      });

      if (response.ok) {
        // Reset form to default values
        form.reset({
          amount: "",
          category: type === "expense" ? "Food & Dining" : "Salary",
          description: "",
          date: new Date().toISOString().split("T")[0],
          type,
        });

        // Show success toast
        const typeLabel = type === "income" ? "income" : "expense";
        showSuccess(
          `${
            typeLabel.charAt(0).toUpperCase() + typeLabel.slice(1)
          } added successfully!`,
          `$${data.amount} has been recorded. You're building a clear picture of your finances! 🎉`
        );

        if (onSuccess) {
          onSuccess();
        }
      } else {
        const errorData = await response.json();

        // Set form errors if validation failed on server
        if (response.status === 400 && errorData.errors) {
          Object.entries(errorData.errors).forEach(([field, message]) => {
            form.setError(field as any, {
              type: "server",
              message: message as string,
            });
          });
        } else {
          // Generic error message
          form.setError("root", {
            type: "server",
            message: `😔 Failed to add ${type}. Please try again.`,
          });
        }
      }
    } catch (error) {
      console.error(`Error adding ${type}:`, error);
      form.setError("root", {
        type: "server",
        message:
          "🤔 Something went wrong. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    handleSubmit,
  };
}

interface UseEditTransactionFormProps {
  transactionId: string;
  form: UseFormReturn<any>;
  onSuccess?: () => void;
}

export function useEditTransactionForm({
  transactionId,
  form,
  onSuccess,
}: UseEditTransactionFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/transactions/${transactionId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: data.amount,
          description: data.description,
          category: data.category,
          date: data.date,
        }),
      });

      if (response.ok) {
        if (onSuccess) {
          onSuccess();
        }
      } else {
        const errorData = await response.json();

        if (response.status === 400 && errorData.errors) {
          Object.entries(errorData.errors).forEach(([field, message]) => {
            form.setError(field as any, {
              type: "server",
              message: message as string,
            });
          });
        } else {
          form.setError("root", {
            type: "server",
            message: "😔 Failed to update transaction. Please try again.",
          });
        }
      }
    } catch (error) {
      console.error("Error updating transaction:", error);
      form.setError("root", {
        type: "server",
        message:
          "🤔 Something went wrong. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    handleSubmit,
  };
}
