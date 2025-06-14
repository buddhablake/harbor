import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface ParsedTransaction {
  date: Date;
  amount: number;
  description: string;
  type: "income" | "expense";
  category: string;
}

const SYSTEM_PROMPT = `You are a financial data extraction assistant. Your job is to analyze bank statement content and extract transaction information.

INSTRUCTIONS:
1. Extract each transaction with: date, amount, description, type (income/expense), and category
2. For amounts: Use positive numbers for all amounts. Determine income vs expense based on context, not sign.
3. For dates: Convert to YYYY-MM-DD format
4. For descriptions: Clean up and summarize the transaction purpose
5. For categories: Map to these autism-friendly categories:

INCOME CATEGORIES:
- Salary (regular job payments)
- Freelance (contract/project work)  
- Benefits (government assistance, disability, unemployment)
- Gifts (money from family/friends)
- Other Income (investments, refunds, etc.)

EXPENSE CATEGORIES:
- Food & Dining (meals, groceries, restaurants)
- Healthcare (medical, therapy, medications)
- Transportation (gas, public transit, rideshare, car maintenance)
- Sensory Items (headphones, fidget tools, comfort items)
- Therapy & Support (ABA, occupational therapy, counseling)
- Entertainment (hobbies, games, movies, activities)
- Shopping (clothes, household items, online purchases)
- Bills & Utilities (rent, phone, internet, electric)
- Personal Care (hygiene, grooming, self-care)
- Education (books, courses, school supplies)
- Business Expenses (work-related costs)

RESPONSE FORMAT:
Return ONLY a valid JSON array with this exact structure:
[
  {
    "date": "2024-01-15",
    "amount": 1250.00,
    "description": "Salary payment",
    "type": "income",
    "category": "Salary"
  },
  {
    "date": "2024-01-16", 
    "amount": 45.67,
    "description": "Grocery shopping at Walmart",
    "type": "expense",
    "category": "Food & Dining"
  }
]

IMPORTANT:
- Return ONLY the JSON array, no other text
- Skip headers, balances, fees, or non-transaction entries
- If unsure about category, choose the closest match
- For unclear transaction types, assume expense unless clearly income
- Ensure all dates are valid and in YYYY-MM-DD format
- Ensure all amounts are positive numbers
- Minimum transaction amount should be $0.01`;

export async function processTransactionsWithClaude(
  fileContent: string
): Promise<ParsedTransaction[]> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY environment variable is not set");
  }

  try {
    const message = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 4000,
      temperature: 0,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Please extract transactions from this bank statement content:\n\n${fileContent}`,
        },
      ],
    });

    const responseText = message.content[0].type === "text" 
      ? message.content[0].text 
      : "";

    if (!responseText.trim()) {
      throw new Error("Empty response from Claude API");
    }

    // Parse the JSON response
    let transactions: any[];
    try {
      // Clean the response to ensure it's valid JSON
      const cleanedResponse = responseText.trim();
      transactions = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error("JSON parsing error:", parseError);
      console.error("Raw response:", responseText);
      throw new Error("Invalid JSON response from Claude API");
    }

    if (!Array.isArray(transactions)) {
      throw new Error("Claude API response is not an array");
    }

    // Validate and transform transactions
    const validTransactions: ParsedTransaction[] = [];
    
    for (const transaction of transactions) {
      try {
        // Validate required fields
        if (!transaction.date || !transaction.amount || !transaction.description || 
            !transaction.type || !transaction.category) {
          console.warn("Skipping incomplete transaction:", transaction);
          continue;
        }

        // Validate and parse date
        const date = new Date(transaction.date);
        if (isNaN(date.getTime())) {
          console.warn("Invalid date in transaction:", transaction);
          continue;
        }

        // Validate amount
        const amount = parseFloat(transaction.amount);
        if (isNaN(amount) || amount <= 0) {
          console.warn("Invalid amount in transaction:", transaction);
          continue;
        }

        // Validate type
        if (!["income", "expense"].includes(transaction.type)) {
          console.warn("Invalid type in transaction:", transaction);
          continue;
        }

        validTransactions.push({
          date,
          amount,
          description: transaction.description.trim(),
          type: transaction.type,
          category: transaction.category.trim(),
        });

      } catch (validationError) {
        console.warn("Error validating transaction:", transaction, validationError);
        continue;
      }
    }

    if (validTransactions.length === 0) {
      throw new Error("No valid transactions found in the response");
    }

    return validTransactions;

  } catch (error) {
    console.error("Claude API error:", error);
    
    if (error instanceof Error) {
      // Re-throw known errors
      throw error;
    }
    
    // Handle unknown errors
    throw new Error("Failed to process transactions with Claude API");
  }
}