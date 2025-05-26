import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { settingsSchema } from "@/app/lib/validations/transaction-schemas";

// GET - Fetch user settings
export async function GET() {
  try {
    // Get the first settings record (single user app)
    const settings = await prisma.userSettings.findFirst();

    if (!settings) {
      // Return default settings if none exist
      return NextResponse.json({
        theme: "system",
        currency: "USD",
        dateFormat: "MM/dd/yyyy",
        notifications: true,
        emailNotifications: false,
        budgetAlerts: true,
        lowBalanceAlerts: true,
        lowBalanceThreshold: 100.0,
      });
    }

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Failed to fetch settings:", error);
    return NextResponse.json(
      { error: "🤔 Something went wrong while loading your settings." },
      { status: 500 }
    );
  }
}

// PUT - Update user settings
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the request data
    let validatedData;
    try {
      validatedData = settingsSchema.parse(body);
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
          error: "😔 Please check your settings and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    // Get the first settings record to update, or create if none exist
    let settings = await prisma.userSettings.findFirst();

    if (settings) {
      // Update existing settings
      settings = await prisma.userSettings.update({
        where: { id: settings.id },
        data: {
          theme: validatedData.theme,
          currency: validatedData.currency,
          dateFormat: validatedData.dateFormat,
          notifications: validatedData.notifications,
          emailNotifications: validatedData.emailNotifications,
          budgetAlerts: validatedData.budgetAlerts,
          lowBalanceAlerts: validatedData.lowBalanceAlerts,
          lowBalanceThreshold: validatedData.lowBalanceThreshold,
        },
      });
    } else {
      // Create new settings
      settings = await prisma.userSettings.create({
        data: {
          theme: validatedData.theme || "system",
          currency: validatedData.currency || "USD",
          dateFormat: validatedData.dateFormat || "MM/dd/yyyy",
          notifications: validatedData.notifications ?? true,
          emailNotifications: validatedData.emailNotifications ?? false,
          budgetAlerts: validatedData.budgetAlerts ?? true,
          lowBalanceAlerts: validatedData.lowBalanceAlerts ?? true,
          lowBalanceThreshold: validatedData.lowBalanceThreshold || 100.0,
        },
      });
    }

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Failed to update settings:", error);
    return NextResponse.json(
      {
        error:
          "🤔 Something went wrong while saving your settings. Please try again.",
      },
      { status: 500 }
    );
  }
}
