"use client";

import { useState, useEffect } from "react";
import { Container, Flex } from "@radix-ui/themes";
import { DashboardHeader } from "@/app/components/features/dashboard/dashboard-header";
import { BalanceCards } from "@/app/components/features/dashboard/balance-cards";
import { TransactionTable } from "@/app/components/features/dashboard/transaction-table";
import { TransactionDialogs } from "@/app/components/features/dashboard/transaction-dialogs";
import { EmptyState } from "@/app/components/features/dashboard/empty-state";
import { BankStatementUpload } from "@/app/components/features/dashboard/bank-statement-upload";
import { useToast } from "@/app/hooks/use-toast";
import {
  BalanceData,
  Transaction,
  TransactionData,
} from "@/app/components/features/dashboard/types";

export default function Dashboard() {
  const { showSuccess, showError } = useToast();

  const [balanceData, setBalanceData] = useState<BalanceData | null>(null);
  const [transactionData, setTransactionData] =
    useState<TransactionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Delete dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] =
    useState<Transaction | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Edit dialog state
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [transactionToEdit, setTransactionToEdit] =
    useState<Transaction | null>(null);

  // Add dialogs state
  const [addIncomeDialogOpen, setAddIncomeDialogOpen] = useState(false);
  const [addExpenseDialogOpen, setAddExpenseDialogOpen] = useState(false);
  
  // Bank statement upload dialog state
  const [bankStatementUploadOpen, setBankStatementUploadOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [balanceResponse, transactionsResponse] = await Promise.all([
          fetch("/api/balance"),
          fetch("/api/transactions/recent"),
        ]);

        const balance = await balanceResponse.json();
        const transactions = await transactionsResponse.json();

        setBalanceData(balance);
        setTransactionData(transactions);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const refreshData = async () => {
    const [balanceResponse, transactionsResponse] = await Promise.all([
      fetch("/api/balance"),
      fetch("/api/transactions/recent"),
    ]);

    const balance = await balanceResponse.json();
    const transactions = await transactionsResponse.json();

    setBalanceData(balance);
    setTransactionData(transactions);
  };

  const handleDeleteClick = (transaction: Transaction) => {
    setTransactionToDelete(transaction);
    setDeleteDialogOpen(true);
  };

  const handleEditClick = (transaction: Transaction) => {
    setTransactionToEdit(transaction);
    setEditDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!transactionToDelete) return;

    setIsDeleting(true);
    try {
      const response = await fetch(
        `/api/transactions/${transactionToDelete.id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        await refreshData();
        setDeleteDialogOpen(false);
        setTransactionToDelete(null);
        showSuccess(
          "Transaction deleted",
          "Your transaction has been successfully removed."
        );
      } else {
        showError(
          "Delete failed",
          "Failed to delete transaction. Please try again."
        );
      }
    } catch (error) {
      console.error("Error deleting transaction:", error);
      showError(
        "Something went wrong",
        "An unexpected error occurred. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditSuccess = async () => {
    await refreshData();
    setEditDialogOpen(false);
    setTransactionToEdit(null);
    showSuccess(
      "Transaction updated",
      "Your changes have been saved successfully."
    );
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setTransactionToDelete(null);
  };

  const handleEditCancel = () => {
    setEditDialogOpen(false);
    setTransactionToEdit(null);
  };

  const handleAddIncomeClick = () => {
    setAddIncomeDialogOpen(true);
  };

  const handleAddExpenseClick = () => {
    setAddExpenseDialogOpen(true);
  };

  const handleAddIncomeCancel = () => {
    setAddIncomeDialogOpen(false);
  };

  const handleAddExpenseCancel = () => {
    setAddExpenseDialogOpen(false);
  };

  const handleAddIncomeSuccess = async () => {
    await refreshData();
    setAddIncomeDialogOpen(false);
  };

  const handleAddExpenseSuccess = async () => {
    await refreshData();
    setAddExpenseDialogOpen(false);
  };

  const handleUploadBankStatementClick = () => {
    setBankStatementUploadOpen(true);
  };

  const handleBankStatementUploadCancel = () => {
    setBankStatementUploadOpen(false);
  };

  const handleBankStatementUploadSuccess = async () => {
    await refreshData();
    setBankStatementUploadOpen(false);
    showSuccess(
      "Bank statement processed",
      "Your transactions have been automatically added and categorized."
    );
  };

  return (
    <Container size="4" p="4">
      <Flex direction="column" gap="6">
        <DashboardHeader
          onAddIncomeClick={handleAddIncomeClick}
          onAddExpenseClick={handleAddExpenseClick}
          onUploadBankStatementClick={handleUploadBankStatementClick}
        />

        <BalanceCards
          balanceData={balanceData}
          transactionData={transactionData}
          isLoading={isLoading}
        />

        <TransactionTable
          transactionData={transactionData}
          isLoading={isLoading}
          onDeleteClick={handleDeleteClick}
          onEditClick={handleEditClick}
        />

        <EmptyState
          isLoading={isLoading}
          hasTransactions={transactionData?.hasTransactions || false}
        />
      </Flex>

      <TransactionDialogs
        deleteDialogOpen={deleteDialogOpen}
        transactionToDelete={transactionToDelete}
        isDeleting={isDeleting}
        onDeleteConfirm={handleDeleteConfirm}
        onDeleteCancel={handleDeleteCancel}
        editDialogOpen={editDialogOpen}
        transactionToEdit={transactionToEdit}
        onEditSuccess={handleEditSuccess}
        onEditCancel={handleEditCancel}
        addIncomeDialogOpen={addIncomeDialogOpen}
        onAddIncomeCancel={handleAddIncomeCancel}
        onAddIncomeSuccess={handleAddIncomeSuccess}
        addExpenseDialogOpen={addExpenseDialogOpen}
        onAddExpenseCancel={handleAddExpenseCancel}
        onAddExpenseSuccess={handleAddExpenseSuccess}
      />

      <BankStatementUpload
        open={bankStatementUploadOpen}
        onCancel={handleBankStatementUploadCancel}
        onSuccess={handleBankStatementUploadSuccess}
      />
    </Container>
  );
}
