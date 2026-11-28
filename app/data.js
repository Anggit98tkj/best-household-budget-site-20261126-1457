// HomeLedger seed data: the Rivera household, November 2026.
// Amounts are in US dollars. Income is type "income", everything else is an
// expense in one of the budget categories below.

export const MONTH_LABEL = 'November 2026';

export const CATEGORIES = [
  { id: 'housing', label: 'Housing' },
  { id: 'groceries', label: 'Groceries' },
  { id: 'transport', label: 'Transport' },
  { id: 'utilities', label: 'Utilities' },
  { id: 'dining', label: 'Dining out' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'health', label: 'Health' },
  { id: 'kids', label: 'Kids & school' },
  { id: 'clothing', label: 'Clothing' },
  { id: 'savings', label: 'Savings' },
];

export const BUDGETS = {
  housing: 1500,
  groceries: 650,
  transport: 300,
  utilities: 220,
  dining: 200,
  entertainment: 150,
  health: 120,
  kids: 260,
  clothing: 100,
  savings: 800,
};

// A goal's progress as a whole percent, capped at 100. The dashboard and
// the goals page both show it, so it lives here instead of twice in views.
export function goalPct(g) {
  return g.target > 0 ? Math.min(100, Math.round((g.saved / g.target) * 100)) : 0;
}

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 10000, saved: 6400 },
  { id: 'vacation', name: 'Family vacation', target: 2500, saved: 1250 },
  { id: 'car', name: 'New car down payment', target: 8000, saved: 3100 },
];

export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', description: 'Monthly salary', category: 'income', amount: 4800, type: 'income' },
  { id: 't02', date: '2026-11-01', description: 'Rent', category: 'housing', amount: 1450, type: 'expense' },
  { id: 't03', date: '2026-11-02', description: 'Whole Foods', category: 'groceries', amount: 86.40, type: 'expense' },
  { id: 't04', date: '2026-11-03', description: 'Gas station', category: 'transport', amount: 42.00, type: 'expense' },
  { id: 't05', date: '2026-11-03', description: 'Electric bill', category: 'utilities', amount: 98.50, type: 'expense' },
  { id: 't06', date: '2026-11-04', description: "Trader Joe's", category: 'groceries', amount: 64.20, type: 'expense' },
  { id: 't07', date: '2026-11-05', description: 'Bus pass', category: 'transport', amount: 34.00, type: 'expense' },
  { id: 't08', date: '2026-11-06', description: 'Pizza night', category: 'dining', amount: 38.50, type: 'expense' },
  { id: 't09', date: '2026-11-07', description: 'Pharmacy', category: 'health', amount: 24.75, type: 'expense' },
  { id: 't10', date: '2026-11-08', description: 'Costco', category: 'groceries', amount: 142.30, type: 'expense' },
  { id: 't11', date: '2026-11-09', description: 'Movie tickets', category: 'entertainment', amount: 32.00, type: 'expense' },
  { id: 't12', date: '2026-11-10', description: 'Internet', category: 'utilities', amount: 79.99, type: 'expense' },
  { id: 't13', date: '2026-11-11', description: 'School supplies', category: 'kids', amount: 46.80, type: 'expense' },
  { id: 't14', date: '2026-11-12', description: 'Freelance design', category: 'income', amount: 650, type: 'income' },
  { id: 't15', date: '2026-11-13', description: 'Farmers market', category: 'groceries', amount: 38.90, type: 'expense' },
  { id: 't16', date: '2026-11-14', description: 'Gas station', category: 'transport', amount: 45.10, type: 'expense' },
  { id: 't17', date: '2026-11-15', description: 'Water bill', category: 'utilities', amount: 42.30, type: 'expense' },
  { id: 't18', date: '2026-11-16', description: 'Takeout Thai', category: 'dining', amount: 44.20, type: 'expense' },
  { id: 't19', date: '2026-11-17', description: 'Kids shoes', category: 'clothing', amount: 59.95, type: 'expense' },
  { id: 't20', date: '2026-11-18', description: 'Gym membership', category: 'health', amount: 35.00, type: 'expense' },
  { id: 't21', date: '2026-11-19', description: 'Grocery run', category: 'groceries', amount: 72.60, type: 'expense' },
  { id: 't22', date: '2026-11-20', description: 'Streaming', category: 'entertainment', amount: 15.99, type: 'expense' },
  { id: 't23', date: '2026-11-21', description: 'School lunch', category: 'kids', amount: 28.40, type: 'expense' },
  { id: 't24', date: '2026-11-22', description: 'Grocery run', category: 'groceries', amount: 91.15, type: 'expense' },
  { id: 't25', date: '2026-11-23', description: 'Car insurance', category: 'transport', amount: 112.00, type: 'expense' },
  { id: 't26', date: '2026-11-24', description: 'Dinner out', category: 'dining', amount: 62.30, type: 'expense' },
  { id: 't27', date: '2026-11-25', description: 'Pharmacy', category: 'health', amount: 18.20, type: 'expense' },
  { id: 't28', date: '2026-11-26', description: 'Grocery run', category: 'groceries', amount: 58.75, type: 'expense' },
  { id: 't29', date: '2026-11-27', description: 'Savings transfer', category: 'savings', amount: 800, type: 'expense' },
  { id: 't30', date: '2026-11-28', description: 'Concert tickets', category: 'entertainment', amount: 45.00, type: 'expense' },
];
