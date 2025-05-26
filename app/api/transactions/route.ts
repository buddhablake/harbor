import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";
import {
  incomeTransactionSchema,
  expenseTransactionSchema,
} from "@/app/lib/validations/transaction-schemas";
import { localDateStringToDate } from "@/app/lib/utils/date-utils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type } = body;

    // Validate based on transaction type
    let validatedData;
    try {
      if (type === "income") {
        validatedData = incomeTransactionSchema.parse(body);
      } else if (type === "expense") {
        validatedData = expenseTransactionSchema.parse(body);
      } else {
        return NextResponse.json(
          {
            error:
              "🤔 Invalid transaction type. Please specify 'income' or 'expense'.",
            errors: { type: "Please select either income or expense" },
          },
          { status: 400 }
        );
      }
    } catch (validationError: any) {
      // Format Zod errors for frontend
      const errors: Record<string, string> = {};
      if (validationError.errors) {
        validationError.errors.forEach((err: any) => {
          const field = err.path[0];
          errors[field] = err.message;
        });
      }

      return NextResponse.json(
        {
          error: "😔 Please check your information and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const { amount, description, category: categoryName, date } = validatedData;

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
        date: localDateStringToDate(date),
        categoryId: category.id,
      },
    });

    return NextResponse.json({ success: true, transaction });
  } catch (error) {
    console.error("Error creating transaction:", error);
    return NextResponse.json(
      { error: "🤔 Something went wrong on our end. Please try again." },
      { status: 500 }
    );
  }
}
