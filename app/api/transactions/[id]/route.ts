import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { editTransactionSchema } from "@/app/lib/validations/transaction-schemas";
import { localDateStringToDate } from "@/app/lib/utils/date-utils";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check if transaction exists
    const existingTransaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!existingTransaction) {
      return NextResponse.json(
        {
          error: "😔 Transaction not found. It may have already been deleted.",
        },
        { status: 404 }
      );
    }

    // Delete the transaction
    await prisma.transaction.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting transaction:", error);
    return NextResponse.json(
      { error: "🤔 Something went wrong while deleting. Please try again." },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Check if transaction exists first
    const existingTransaction = await prisma.transaction.findUnique({
      where: { id },
      include: { category: true },
    });

    if (!existingTransaction) {
      return NextResponse.json(
        { error: "😔 Transaction not found. It may have been deleted." },
        { status: 404 }
      );
    }

    // Add the transaction type to the body for validation
    const bodyWithType = {
      ...body,
      type: existingTransaction.type,
    };

    // Validate the request data
    let validatedData;
    try {
      validatedData = editTransactionSchema.parse(bodyWithType);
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
      where: { name: categoryName, type: existingTransaction.type },
    });

    if (!category) {
      category = await prisma.category.create({
        data: {
          name: categoryName,
          type: existingTransaction.type,
          color: existingTransaction.type === "income" ? "#10b981" : "#ef4444",
          icon: "circle",
        },
      });
    }

    // Update the transaction
    const updatedTransaction = await prisma.transaction.update({
      where: { id },
      data: {
        amount: parseFloat(amount),
        description,
        date: localDateStringToDate(date),
        categoryId: category.id,
      },
      include: { category: true },
    });

    return NextResponse.json({
      success: true,
      transaction: updatedTransaction,
      message: "Transaction updated successfully",
    });
  } catch (error) {
    console.error("Error updating transaction:", error);
    return NextResponse.json(
      { error: "🤔 Something went wrong while updating. Please try again." },
      { status: 500 }
    );
  }
}
