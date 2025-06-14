import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { parseFileContent } from "../../../lib/bank-statement-parser";
import { processTransactionsWithClaude } from "../../../lib/claude-service";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ["application/pdf", "text/csv", "text/plain"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload PDF, CSV, or TXT files." },
        { status: 400 }
      );
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File too large. Please upload files smaller than 10MB." },
        { status: 400 }
      );
    }

    // Parse file content based on type
    let rawContent: string;
    try {
      rawContent = await parseFileContent(file);
    } catch (parseError) {
      console.error("File parsing error:", parseError);
      return NextResponse.json(
        { error: "Failed to parse file. Please ensure the file is not corrupted." },
        { status: 400 }
      );
    }

    if (!rawContent.trim()) {
      return NextResponse.json(
        { error: "File appears to be empty or contains no readable content." },
        { status: 400 }
      );
    }

    // Process with Claude API
    let transactions;
    try {
      transactions = await processTransactionsWithClaude(rawContent);
    } catch (claudeError) {
      console.error("Claude processing error:", claudeError);
      return NextResponse.json(
        { error: "Failed to process transactions. Please try again or contact support." },
        { status: 500 }
      );
    }

    if (!transactions || transactions.length === 0) {
      return NextResponse.json(
        { error: "No transactions found in the file. Please ensure the file contains valid transaction data." },
        { status: 400 }
      );
    }

    // Save transactions to database
    const createdTransactions = [];
    const errors = [];

    for (const transaction of transactions) {
      try {
        // Find or create category
        let category = await prisma.category.findFirst({
          where: { 
            name: transaction.category, 
            type: transaction.type 
          },
        });

        if (!category) {
          category = await prisma.category.create({
            data: {
              name: transaction.category,
              type: transaction.type,  
              color: transaction.type === "income" ? "#10b981" : "#ef4444",
              icon: "circle",
            },
          });
        }

        // Create transaction
        const createdTransaction = await prisma.transaction.create({
          data: {
            amount: transaction.amount,
            description: transaction.description,
            type: transaction.type,
            date: transaction.date,
            categoryId: category.id,
          },
          include: {
            category: true,
          },
        });

        createdTransactions.push(createdTransaction);
      } catch (dbError) {
        console.error("Database error for transaction:", transaction, dbError);
        errors.push(`Failed to save transaction: ${transaction.description}`);
      }
    }

    // Return results
    const response = {
      success: true,
      message: `Successfully processed ${createdTransactions.length} transactions`,
      transactionsCreated: createdTransactions.length,
      totalFound: transactions.length,
      errors: errors.length > 0 ? errors : undefined,
    };

    return NextResponse.json(response);

  } catch (error) {
    console.error("Upload endpoint error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}