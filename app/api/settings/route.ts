import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

// GET - Fetch user settings
export async function GET() {
  try {
    // For now, we'll use a default user ID (in a real app, this would come from auth)
    const defaultUserId = "default-user";

    // Get or create user
    let user = await prisma.user.findUnique({
      where: { id: defaultUserId },
      include: { settings: true },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          id: defaultUserId,
          name: "Default User",
          email: "user@example.com",
        },
        include: { settings: true },
      });
    }

    // Get or create settings
    let settings = user.settings;
    if (!settings) {
      settings = await prisma.userSettings.create({
        data: {
          userId: defaultUserId,
        },
      });
    }

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Failed to fetch settings:", error);
    return NextResponse.json(
      { error: "Failed to fetch settings" },
      { status: 500 }
    );
  }
}

// PUT - Update user settings
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const defaultUserId = "default-user";

    // Ensure user exists
    let user = await prisma.user.findUnique({
      where: { id: defaultUserId },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          id: defaultUserId,
          name: "Default User",
          email: "user@example.com",
        },
      });
    }

    // Update or create settings
    const settings = await prisma.userSettings.upsert({
      where: { userId: defaultUserId },
      update: {
        theme: body.theme,
        currency: body.currency,
        dateFormat: body.dateFormat,
        notifications: body.notifications,
        emailNotifications: body.emailNotifications,
        budgetAlerts: body.budgetAlerts,
        lowBalanceAlerts: body.lowBalanceAlerts,
        lowBalanceThreshold: body.lowBalanceThreshold,
      },
      create: {
        userId: defaultUserId,
        theme: body.theme || "system",
        currency: body.currency || "USD",
        dateFormat: body.dateFormat || "MM/dd/yyyy",
        notifications: body.notifications ?? true,
        emailNotifications: body.emailNotifications ?? false,
        budgetAlerts: body.budgetAlerts ?? true,
        lowBalanceAlerts: body.lowBalanceAlerts ?? true,
        lowBalanceThreshold: body.lowBalanceThreshold || 100.0,
      },
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Failed to update settings:", error);
    return NextResponse.json(
      { error: "Failed to update settings" },
      { status: 500 }
    );
  }
}
