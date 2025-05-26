import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

export async function GET() {
  try {
    // Get all transactions (no user filtering needed)
    const transactions = await prisma.transaction.findMany();

    if (transactions.length === 0) {
      return NextResponse.json({
        balance: 0,
        totalIncome: 0,
        totalExpenses: 0,
        hasTransactions: false,
      });
    }

    // Calculate totals
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    return NextResponse.json({
      balance,
      totalIncome,
      totalExpenses,
      hasTransactions: true,
      transactionCount: transactions.length,
    });
  } catch (error) {
    console.error("Error fetching balance:", error);
    return NextResponse.json(
      { error: "Failed to fetch balance" },
      { status: 500 }
    );
  }
}
