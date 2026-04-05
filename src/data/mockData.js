// ── Categories ──────────────────────────────────────────────────
export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#6366f1', icon: '🏠' },
  { id: 'food', label: 'Food & Dining', color: '#f59e0b', icon: '🍔' },
  { id: 'transport', label: 'Transportation', color: '#06b6d4', icon: '🚗' },
  { id: 'shopping', label: 'Shopping', color: '#ec4899', icon: '🛍️' },
  { id: 'entertainment', label: 'Entertainment', color: '#8b5cf6', icon: '🎬' },
  { id: 'utilities', label: 'Utilities', color: '#64748b', icon: '💡' },
  { id: 'health', label: 'Health', color: '#10b981', icon: '🏥' },
  { id: 'travel', label: 'Travel', color: '#f43f5e', icon: '✈️' },
  { id: 'education', label: 'Education', color: '#3b82f6', icon: '📚' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#a855f7', icon: '📱' },
  { id: 'income', label: 'Income', color: '#10b981', icon: '💰' },
];

// ── Transactions (65 items, spanning Jan 2025 – Dec 2025) ───────
export const TRANSACTIONS = [
  // January
  { id: 1, date: '2025-01-03', description: 'Monthly Salary', amount: 7500, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 2, date: '2025-01-05', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 3, date: '2025-01-08', description: 'Grocery Shopping', amount: 142.50, type: 'expense', category: 'food', merchant: 'Whole Foods', status: 'completed' },
  { id: 4, date: '2025-01-12', description: 'Netflix Subscription', amount: 15.99, type: 'expense', category: 'subscriptions', merchant: 'Netflix', status: 'completed' },
  { id: 5, date: '2025-01-15', description: 'Gas Station', amount: 52.30, type: 'expense', category: 'transport', merchant: 'Shell', status: 'completed' },
  // February
  { id: 6, date: '2025-02-01', description: 'Monthly Salary', amount: 7500, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 7, date: '2025-02-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 8, date: '2025-02-07', description: 'Restaurant Dinner', amount: 87.25, type: 'expense', category: 'food', merchant: 'The Italian Place', status: 'completed' },
  { id: 9, date: '2025-02-10', description: 'Gym Membership', amount: 49.99, type: 'expense', category: 'health', merchant: 'FitLife Gym', status: 'completed' },
  { id: 10, date: '2025-02-14', description: "Valentine's Gift", amount: 120, type: 'expense', category: 'shopping', merchant: 'Amazon', status: 'completed' },
  { id: 11, date: '2025-02-18', description: 'Electric Bill', amount: 95.40, type: 'expense', category: 'utilities', merchant: 'City Power Co.', status: 'completed' },
  // March
  { id: 12, date: '2025-03-01', description: 'Monthly Salary', amount: 7500, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 13, date: '2025-03-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 14, date: '2025-03-06', description: 'Spotify Premium', amount: 11.99, type: 'expense', category: 'subscriptions', merchant: 'Spotify', status: 'completed' },
  { id: 15, date: '2025-03-10', description: 'Online Course', amount: 199, type: 'expense', category: 'education', merchant: 'Udemy', status: 'completed' },
  { id: 16, date: '2025-03-15', description: 'Freelance Payment', amount: 1200, type: 'income', category: 'income', merchant: 'Client A', status: 'completed' },
  { id: 17, date: '2025-03-20', description: 'Movie Tickets', amount: 36, type: 'expense', category: 'entertainment', merchant: 'AMC Theatres', status: 'completed' },
  // April
  { id: 18, date: '2025-04-01', description: 'Monthly Salary', amount: 7500, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 19, date: '2025-04-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 20, date: '2025-04-08', description: 'Grocery Shopping', amount: 168.75, type: 'expense', category: 'food', merchant: 'Trader Joe\'s', status: 'completed' },
  { id: 21, date: '2025-04-12', description: 'Car Insurance', amount: 142, type: 'expense', category: 'transport', merchant: 'Geico', status: 'completed' },
  { id: 22, date: '2025-04-15', description: 'Tax Refund', amount: 2340, type: 'income', category: 'income', merchant: 'IRS', status: 'completed' },
  { id: 23, date: '2025-04-20', description: 'New Sneakers', amount: 159.99, type: 'expense', category: 'shopping', merchant: 'Nike', status: 'completed' },
  // May
  { id: 24, date: '2025-05-01', description: 'Monthly Salary', amount: 7500, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 25, date: '2025-05-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 26, date: '2025-05-06', description: 'Internet Bill', amount: 79.99, type: 'expense', category: 'utilities', merchant: 'Comcast', status: 'completed' },
  { id: 27, date: '2025-05-10', description: 'Concert Tickets', amount: 175, type: 'expense', category: 'entertainment', merchant: 'Ticketmaster', status: 'completed' },
  { id: 28, date: '2025-05-15', description: 'Doctor Visit', amount: 85, type: 'expense', category: 'health', merchant: 'City Medical Center', status: 'completed' },
  { id: 29, date: '2025-05-22', description: 'Weekend Trip', amount: 450, type: 'expense', category: 'travel', merchant: 'Airbnb', status: 'completed' },
  // June
  { id: 30, date: '2025-06-01', description: 'Monthly Salary', amount: 7800, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 31, date: '2025-06-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 32, date: '2025-06-07', description: 'Grocery Shopping', amount: 195.20, type: 'expense', category: 'food', merchant: 'Whole Foods', status: 'completed' },
  { id: 33, date: '2025-06-12', description: 'AWS Certification', amount: 300, type: 'expense', category: 'education', merchant: 'Amazon Web Services', status: 'completed' },
  { id: 34, date: '2025-06-18', description: 'Freelance Payment', amount: 1500, type: 'income', category: 'income', merchant: 'Client B', status: 'completed' },
  // July
  { id: 35, date: '2025-07-01', description: 'Monthly Salary', amount: 7800, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 36, date: '2025-07-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 37, date: '2025-07-08', description: 'Summer Clothes', amount: 234.50, type: 'expense', category: 'shopping', merchant: 'Zara', status: 'completed' },
  { id: 38, date: '2025-07-12', description: 'Netflix Subscription', amount: 15.99, type: 'expense', category: 'subscriptions', merchant: 'Netflix', status: 'completed' },
  { id: 39, date: '2025-07-15', description: 'Flight Booking', amount: 380, type: 'expense', category: 'travel', merchant: 'Delta Airlines', status: 'completed' },
  { id: 40, date: '2025-07-20', description: 'Restaurant', amount: 65.80, type: 'expense', category: 'food', merchant: 'Chipotle', status: 'completed' },
  // August
  { id: 41, date: '2025-08-01', description: 'Monthly Salary', amount: 7800, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 42, date: '2025-08-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 43, date: '2025-08-07', description: 'Electric Bill', amount: 128.60, type: 'expense', category: 'utilities', merchant: 'City Power Co.', status: 'completed' },
  { id: 44, date: '2025-08-11', description: 'Book Purchase', amount: 42.99, type: 'expense', category: 'education', merchant: 'Barnes & Noble', status: 'completed' },
  { id: 45, date: '2025-08-16', description: 'Gaming Console', amount: 499, type: 'expense', category: 'entertainment', merchant: 'Best Buy', status: 'completed' },
  // September
  { id: 46, date: '2025-09-01', description: 'Monthly Salary', amount: 7800, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 47, date: '2025-09-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 48, date: '2025-09-06', description: 'Grocery Shopping', amount: 156.40, type: 'expense', category: 'food', merchant: 'Trader Joe\'s', status: 'completed' },
  { id: 49, date: '2025-09-10', description: 'Spotify Premium', amount: 11.99, type: 'expense', category: 'subscriptions', merchant: 'Spotify', status: 'completed' },
  { id: 50, date: '2025-09-15', description: 'Freelance Payment', amount: 2000, type: 'income', category: 'income', merchant: 'Client A', status: 'completed' },
  { id: 51, date: '2025-09-20', description: 'Phone Repair', amount: 89, type: 'expense', category: 'shopping', merchant: 'Apple Store', status: 'completed' },
  // October
  { id: 52, date: '2025-10-01', description: 'Monthly Salary', amount: 7800, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 53, date: '2025-10-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 54, date: '2025-10-07', description: 'Halloween Costume', amount: 65, type: 'expense', category: 'shopping', merchant: 'Spirit Halloween', status: 'completed' },
  { id: 55, date: '2025-10-12', description: 'Dentist Visit', amount: 220, type: 'expense', category: 'health', merchant: 'SmileCare Dental', status: 'completed' },
  { id: 56, date: '2025-10-18', description: 'Gas Station', amount: 48.50, type: 'expense', category: 'transport', merchant: 'Chevron', status: 'completed' },
  // November
  { id: 57, date: '2025-11-01', description: 'Monthly Salary', amount: 8000, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 58, date: '2025-11-03', description: 'Rent Payment', amount: 1800, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'completed' },
  { id: 59, date: '2025-11-08', description: 'Black Friday Shopping', amount: 342, type: 'expense', category: 'shopping', merchant: 'Amazon', status: 'completed' },
  { id: 60, date: '2025-11-12', description: 'Thanksgiving Groceries', amount: 210, type: 'expense', category: 'food', merchant: 'Whole Foods', status: 'completed' },
  { id: 61, date: '2025-11-20', description: 'Cloud Hosting', amount: 29.99, type: 'expense', category: 'subscriptions', merchant: 'DigitalOcean', status: 'pending' },
  // December
  { id: 62, date: '2025-12-01', description: 'Monthly Salary', amount: 8000, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'completed' },
  { id: 63, date: '2025-12-03', description: 'Rent Payment', amount: 1900, type: 'expense', category: 'housing', merchant: 'Oakwood Apartments', status: 'pending' },
  { id: 64, date: '2025-12-10', description: 'Holiday Gifts', amount: 425, type: 'expense', category: 'shopping', merchant: 'Various Stores', status: 'pending' },
  { id: 65, date: '2025-12-15', description: 'Year-End Bonus', amount: 3000, type: 'income', category: 'income', merchant: 'TechCorp Inc.', status: 'pending' },
];

// ── Monthly Balance Data (for line/area chart) ──────────────────
export const MONTHLY_BALANCE = [
  { month: 'Jan', income: 7500, expenses: 2010.79, balance: 12489.21 },
  { month: 'Feb', income: 7500, expenses: 2152.64, balance: 17836.57 },
  { month: 'Mar', income: 8700, expenses: 2046.99, balance: 24489.58 },
  { month: 'Apr', income: 9840, expenses: 2270.74, balance: 32058.84 },
  { month: 'May', income: 7500, expenses: 2589.99, balance: 36968.85 },
  { month: 'Jun', income: 9300, expenses: 2295.20, balance: 43973.65 },
  { month: 'Jul', income: 7800, expenses: 2496.29, balance: 49277.36 },
  { month: 'Aug', income: 7800, expenses: 2470.59, balance: 54606.77 },
  { month: 'Sep', income: 9800, expenses: 2057.39, balance: 62349.38 },
  { month: 'Oct', income: 7800, expenses: 2133.50, balance: 68015.88 },
  { month: 'Nov', income: 8000, expenses: 2381.99, balance: 73633.89 },
  { month: 'Dec', income: 11000, expenses: 2325.00, balance: 82308.89 },
];

// ── Budget Data (per category) ──────────────────────────────────
export const BUDGETS = [
  { category: 'housing', allocated: 2000, spent: 1850, label: 'Housing' },
  { category: 'food', allocated: 500, spent: 472, label: 'Food & Dining' },
  { category: 'transport', allocated: 250, spent: 195, label: 'Transportation' },
  { category: 'shopping', allocated: 400, spent: 520, label: 'Shopping' },
  { category: 'entertainment', allocated: 300, spent: 280, label: 'Entertainment' },
  { category: 'utilities', allocated: 200, spent: 178, label: 'Utilities' },
  { category: 'health', allocated: 200, spent: 145, label: 'Health' },
  { category: 'travel', allocated: 300, spent: 415, label: 'Travel' },
  { category: 'education', allocated: 250, spent: 210, label: 'Education' },
  { category: 'subscriptions', allocated: 100, spent: 85, label: 'Subscriptions' },
];

// ── Summary Stats ───────────────────────────────────────────────
export const SUMMARY = {
  totalBalance: 82308.89,
  monthlyIncome: 11000,
  monthlyExpenses: 2325.00,
  savingsRate: 78.9,
  totalTransactions: 65,
  avgTransaction: 287.45,
};
