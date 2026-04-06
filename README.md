# 💰 Finance Dashboard UI

A modern and interactive **Finance Dashboard** built using React.
This project allows users to track income, expenses, and financial insights with a clean and responsive UI.

---

## 🚀 Live Demo

*https://finance-dashboard-two-snowy.vercel.app/*

---

## 📌 Features

### 📊 Dashboard Overview

* Total Balance, Income, and Expenses summary cards
* Income vs Expenses chart (monthly comparison)
* Spending breakdown visualization

### 💳 Transactions

* View all transactions with date, time, category, and amount
* Add new transactions
* Edit and delete transactions (Admin only)
* Search transactions by category/type

### 🔐 Role-Based UI

* **Admin**: Can add, edit, and delete transactions
* **Viewer**: Read-only access
* Role switch using dropdown (frontend simulation)

### 📈 Insights

* Highest spending category
* Basic financial observations

### 🎨 UI/UX

* Responsive design (mobile + desktop)
* Dark mode support 🌙
* Clean and modern layout inspired by Figma design

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **Charts:** Recharts
* **State Management:** React Context API
* **Storage:** LocalStorage (for persistence)

---

## 📂 Folder Structure

```
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── StatsCards.jsx
│   ├── IncomeExpenseChart.jsx
│   ├── Budget.jsx
│   ├── TransactionsList.jsx
│   ├── AddTransactionModal.jsx
│   └── DarkModeToggle.jsx
│
├── context/
│   └── AppContext.jsx
│
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation & Setup

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/finance-dashboard.git

# Navigate to project
cd finance-dashboard

# Install dependencies
npm install

# Run development server
npm run dev
```

---

## ✨ Key Highlights

* Built reusable components for scalability
* Implemented role-based UI logic without backend
* Managed global state efficiently using Context API
* Designed UI close to real-world fintech dashboards

---

## 📌 Future Improvements

* API integration (mock or real backend)
* Advanced filtering (date range, category)
* Export transactions (CSV/JSON)
* Authentication system
* Better analytics & charts

---

## 🙌 Author

**Purushottam Deore**

* GitHub: https://github.com/purushottam-deore
* LinkedIn: https://www.linkedin.com/in/purushottam-deore/

---

## 📄 License

This project is for educational and evaluation purposes.
