# FinanceFlow 🧠💰

An autism-friendly finance and budget tracker designed with accessibility, simplicity, and sensory considerations in mind.

## 🎯 Purpose

FinanceFlow is specifically designed for people with autism who may find traditional finance apps overwhelming or difficult to navigate. This app focuses on:

- **Clear, predictable layouts** with consistent visual patterns
- **Reduced cognitive load** through simplified interfaces
- **Sensory-friendly design** with calming colors and minimal visual noise
- **Routine-friendly features** that support daily financial habits
- **Visual categorization** with colors and icons for easy recognition

## ✨ Features

### 🏠 Dashboard

- **Quick overview** of financial status at a glance
- **Visual progress bars** for budget tracking
- **Color-coded categories** for easy identification
- **Large, clear buttons** for primary actions

### 💳 Transaction Management

- Simple transaction entry with pre-defined categories
- Visual icons for each category type
- Clear income vs. expense distinction
- Notes field for additional context

### 📊 Budget Tracking

- Visual progress indicators
- Clear spending limits
- Category-based budgeting
- Monthly/weekly/yearly budget periods

### 🎨 Autism-Friendly Design Principles

- **Consistent navigation** - Same layout patterns throughout
- **Predictable interactions** - Buttons and actions work the same way everywhere
- **Reduced sensory overload** - Calm color palette and minimal animations
- **Clear visual hierarchy** - Important information stands out
- **Routine support** - Quick actions for common tasks

## 🛠 Tech Stack

- **Frontend**: Next.js 15 with React 19
- **UI Components**: Radix UI Themes (accessible by design)
- **Database**: SQLite with Prisma ORM
- **Icons**: Lucide React
- **Styling**: Radix Themes + CSS Variables
- **TypeScript**: Full type safety

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone and install dependencies**:

   ```bash
   git clone <your-repo>
   cd my-next-app
   npm install
   ```

2. **Set up the database**:

   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser** to `http://localhost:3000`

## 📁 Project Structure

```
├── app/
│   ├── lib/
│   │   └── prisma.ts          # Database client
│   ├── generated/
│   │   └── prisma/            # Generated Prisma client
│   ├── layout.tsx             # Root layout with Radix Theme
│   └── page.tsx               # Main dashboard
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Default categories
└── README.md
```

## 🗄 Database Schema

### Core Models

- **User**: Basic user information
- **Account**: Bank accounts, credit cards, cash
- **Category**: Expense/income categories with colors and icons
- **Transaction**: Individual financial transactions
- **Budget**: Spending limits by category and time period

### Autism-Friendly Categories

The app includes pre-defined categories that are relevant for people with autism:

- **Sensory Items**: Headphones, fidget tools, comfort items
- **Therapy & Support**: ABA, occupational therapy, counseling
- **Healthcare**: Medical appointments, medications
- **Food & Dining**: Including safe foods and dietary needs
- **Transportation**: Public transit, rideshare, gas
- **Entertainment**: Special interests, hobbies, activities

## 🎨 Design Philosophy

### Accessibility First

- High contrast colors for better readability
- Large touch targets for easier interaction
- Clear, simple language throughout
- Consistent visual patterns

### Sensory Considerations

- Calming blue and green color palette
- Minimal animations and transitions
- Reduced visual clutter
- Optional dark mode support

### Cognitive Load Reduction

- One primary action per screen
- Clear visual hierarchy
- Predictable navigation patterns
- Simple, jargon-free language

## 🔧 Development

### Database Commands

```bash
# Generate Prisma client
npx prisma generate

# Push schema changes
npx prisma db push

# Seed default data
npm run db:seed

# View database
npx prisma studio
```

### Adding New Features

When adding features, consider:

1. **Consistency**: Does it follow existing patterns?
2. **Simplicity**: Is it the simplest solution?
3. **Accessibility**: Can it be used by people with different abilities?
4. **Predictability**: Does it behave as users would expect?

## 🤝 Contributing

This project welcomes contributions, especially from:

- People with autism who can provide user experience feedback
- Accessibility experts
- Developers interested in inclusive design

### Guidelines

- Test with screen readers
- Ensure keyboard navigation works
- Maintain consistent visual patterns
- Write clear, simple documentation

## 📝 License

MIT License - feel free to use this project as a foundation for your own autism-friendly applications.

## 🙏 Acknowledgments

- Built with accessibility-first Radix UI components
- Inspired by the autism community's need for better financial tools
- Designed with input from autism advocacy organizations

---

**Remember**: This app is designed to reduce stress around money management. If you have feedback on how to make it more autism-friendly, please share it!
