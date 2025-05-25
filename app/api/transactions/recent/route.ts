import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function GET() {
  try {
    // Get the default user (same logic as transactions endpoint)
    const user = await prisma.user.findFirst();

    if (!user) {
      return NextResponse.json({
        income: [],
        expenses: [],
        hasTransactions: false,
      });
    }

    // Get recent transactions (last 10 of each type)
    const recentIncome = await prisma.transaction.findMany({
      where: {
        userId: user.id,
        type: "income",
      },
      orderBy: { date: "desc" },
      take: 10,
      include: {
        category: true,
      },
    });

    const recentExpenses = await prisma.transaction.findMany({
      where: {
        userId: user.id,
        type: "expense",
      },
      orderBy: { date: "desc" },
      take: 10,
      include: {
        category: true,
      },
    });

    return NextResponse.json({
      income: recentIncome,
      expenses: recentExpenses,
      hasTransactions: recentIncome.length > 0 || recentExpenses.length > 0,
    });
  } catch (error) {
    console.error("Error fetching recent transactions:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}
