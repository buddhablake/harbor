"use client";

import { useState, useEffect } from "react";
import { Container, Flex } from "@radix-ui/themes";
import { DashboardHeader } from "@/app/components/features/dashboard/dashboard-header";
import { BalanceCards } from "@/app/components/features/dashboard/balance-cards";
import { TransactionTable } from "@/app/components/features/dashboard/transaction-table";
import { TransactionDialogs } from "@/app/components/features/dashboard/transaction-dialogs";
import { EmptyState } from "@/app/components/features/dashboard/empty-state";
import {
  BalanceData,
  Transaction,
  TransactionData,
} from "@/app/components/features/dashboard/types";

export default function Dashboard() {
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
      } else {
        alert("Failed to delete transaction. Please try again.");
      }
    } catch (error) {
      console.error("Error deleting transaction:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditSuccess = async () => {
    await refreshData();
    setEditDialogOpen(false);
    setTransactionToEdit(null);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setTransactionToDelete(null);
  };

  const handleEditCancel = () => {
    setEditDialogOpen(false);
    setTransactionToEdit(null);
  };

  return (
    <Container size="4" p="4">
      <Flex direction="column" gap="6">
        <DashboardHeader />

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
      />
    </Container>
  );
}
