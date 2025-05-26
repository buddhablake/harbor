export interface BalanceData {
  balance: number;
  totalIncome: number;
  totalExpenses: number;
  hasTransactions: boolean;
  transactionCount?: number;
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string;
  type: string;
  category: {
    name: string;
  };
}

export interface TransactionData {
  income: Transaction[];
  expenses: Transaction[];
  hasTransactions: boolean;
}
