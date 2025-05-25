import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, description, type, categoryName, date } = body;

    // For now, we'll create a default user if none exists
    let user = await prisma.user.findFirst();
    if (!user) {
      user = await prisma.user.create({
        data: {
          name: "Default User",
          email: "user@example.com",
        },
      });
    }

    // Create a default account if none exists
    let account = await prisma.account.findFirst({
      where: { userId: user.id },
    });
    if (!account) {
      account = await prisma.account.create({
        data: {
          name: "Main Account",
          type: "checking",
          userId: user.id,
        },
      });
    }

    // Find or create the category
    let category = await prisma.category.findFirst({
      where: { name: categoryName, type },
    });
    if (!category) {
      category = await prisma.category.create({
        data: {
          name: categoryName,
          type,
          color: type === "income" ? "#10b981" : "#ef4444",
          icon: "circle",
        },
      });
    }

    // Create the transaction
    const transaction = await prisma.transaction.create({
      data: {
        amount: parseFloat(amount),
        description,
        type,
        date: new Date(date),
        userId: user.id,
        accountId: account.id,
        categoryId: category.id,
      },
    });

    return NextResponse.json({ success: true, transaction });
  } catch (error) {
    console.error("Error creating transaction:", error);
    return NextResponse.json(
      { error: "Failed to create transaction" },
      { status: 500 }
    );
  }
}
