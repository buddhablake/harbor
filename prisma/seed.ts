import { PrismaClient } from "../app/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  // Create default categories for expenses
  const expenseCategories = [
    {
      name: "Food & Dining",
      color: "#10b981",
      icon: "utensils",
      type: "expense",
    },
    { name: "Transportation", color: "#3b82f6", icon: "car", type: "expense" },
    { name: "Healthcare", color: "#ef4444", icon: "heart", type: "expense" },
    {
      name: "Entertainment",
      color: "#8b5cf6",
      icon: "gamepad-2",
      type: "expense",
    },
    {
      name: "Shopping",
      color: "#f59e0b",
      icon: "shopping-bag",
      type: "expense",
    },
    {
      name: "Bills & Utilities",
      color: "#6b7280",
      icon: "receipt",
      type: "expense",
    },
    {
      name: "Personal Care",
      color: "#ec4899",
      icon: "sparkles",
      type: "expense",
    },
    { name: "Education", color: "#06b6d4", icon: "book", type: "expense" },
    {
      name: "Sensory Items",
      color: "#84cc16",
      icon: "headphones",
      type: "expense",
    },
    {
      name: "Therapy & Support",
      color: "#f97316",
      icon: "heart-handshake",
      type: "expense",
    },
  ];

  // Create default categories for income
  const incomeCategories = [
    { name: "Salary", color: "#10b981", icon: "briefcase", type: "income" },
    { name: "Freelance", color: "#3b82f6", icon: "laptop", type: "income" },
    { name: "Benefits", color: "#8b5cf6", icon: "shield", type: "income" },
    { name: "Gifts", color: "#f59e0b", icon: "gift", type: "income" },
    {
      name: "Other Income",
      color: "#6b7280",
      icon: "plus-circle",
      type: "income",
    },
  ];

  // Clear existing default categories
  await prisma.category.deleteMany({
    where: { isDefault: true },
  });

  // Create all categories
  for (const category of [...expenseCategories, ...incomeCategories]) {
    await prisma.category.create({
      data: {
        name: category.name,
        color: category.color,
        icon: category.icon,
        type: category.type,
        isDefault: true,
      },
    });
  }

  console.log("✅ Default categories created successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
