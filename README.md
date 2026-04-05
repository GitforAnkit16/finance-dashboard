# 💰 Finance Dashboard

A clean, interactive, and responsive finance dashboard built to help users track, analyze, and understand their financial activity.

🔗 **Live Demo:**
[https://finance-dashboard-deploy-dit3dzjl9-ankit-pandas-projects.vercel.app/](https://finance-dashboard-deploy-dit3dzjl9-ankit-pandas-projects.vercel.app/)

---

## 🧠 Overview

This project simulates a real-world finance dashboard where users can:
- Monitor their financial summary
- Manage transactions
- Analyze spending patterns
- Gain actionable insights

The focus is on frontend architecture, clean UI/UX, and dynamic data handling without relying on a backend.

---

## ✨ Features

### 📊 Dashboard
- Summary cards (Total Balance, Income, Expenses, Savings Rate)
- Dynamic balance trend chart
- Spending breakdown (category-wise)
- Recent transactions preview

### 💳 Transactions
- View all transactions in a structured table
- Search across description, merchant, and category
- Filter by:
  - Category
  - Type (Income/Expense)
  - Status
  - Date range
- Sorting (date, amount, alphabetical)
- Add / Edit / Delete transactions (Admin only)
- Export transactions as CSV

### 🔐 Role-Based UI
- **Admin**: Full access (CRUD operations)
- **Viewer**: Read-only access

### 📈 Insights
- Spending breakdown (horizontal bar chart)
- Monthly income vs expenses comparison
- Top merchants analysis
- Budget tracking with progress indicators

---

## 💾 Data Persistence
- Uses `localStorage`
- Data persists across page reloads

---

## 🎨 UI / UX Highlights
- Clean and modern glass-morphism inspired design
- Fully responsive (mobile + desktop)
- Smooth animations and transitions
- Consistent spacing and typography
- No misleading or non-functional UI elements

---

## 🛠️ Tech Stack
- Next.js (App Router)
- React
- Tailwind CSS
- Recharts
- Context API + useReducer

---

## ⚙️ State Management

The app uses a centralized state with:
- React Context + `useReducer`
- Transactions, filters, and roles managed globally
- All charts and summaries are derived from state (no static data)

---

## 🧩 Key Design Decisions
- Focused on frontend-only implementation as per requirements
- Avoided backend to prioritize UI/UX and state architecture
- Replaced static mock data with derived dynamic calculations
- Removed deprecated APIs (e.g., Recharts Cell, activeShape)
- Ensured no dead or misleading UI elements

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/GitforAnkit16/finance-dashboard.git

# Navigate to project
cd finance-dashboard

# Install dependencies
npm install

# Run development server
npm run dev
```

---

## 🧪 Future Improvements
- Backend integration (API + database)
- Authentication system
- Advanced analytics (trend forecasting)
- Custom date picker UI
- Multi-user support

---

## 🙌 Final Note

This project emphasizes clarity, usability, and real-world frontend practices over unnecessary complexity.
