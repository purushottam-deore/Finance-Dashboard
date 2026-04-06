import { useState } from "react";
import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import IncomeExpenseChart from "./components/IncomeExpenseChart";
import Budget from "./components/Budget";
import TransactionsList from "./components/TransactionsList";
import AddTransactionModal from "./components/AddTransactionModal";
import { useApp } from "./context/AppContext";

export default function App() {
  const { role } = useApp();

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen p-6">

      {/*  Main Content */}
      <div className="max-w-7xl mx-auto">

        <Navbar />
        <StatsCards />

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <IncomeExpenseChart />
          </div>
          <Budget />
        </div>

        {role === "admin" && (
          <button
            onClick={() => {
              setEditData(null);
              setOpen(true);
            }}
            className="bg-white dark:bg-gray-800 px-4 py-2 rounded-xl shadow mt-4 font-semibold"
          >
            + Add
          </button>
        )}

        <TransactionsList
          setEditData={setEditData}
          setOpen={setOpen}
        />

      </div>

      
      {open && (
        <AddTransactionModal
          onClose={() => setOpen(false)}
          editData={editData}
        />
      )}

    </div>
  );
}