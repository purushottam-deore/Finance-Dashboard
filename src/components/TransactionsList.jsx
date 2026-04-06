import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function TransactionsList({ setEditData, setOpen }) {
  const { transactions, role, deleteTransaction } = useApp();
  const [search, setSearch] = useState("");

  const filteredTransactions = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow mt-6">
      <h2 className="font-semibold mb-4">Recent Transactions</h2>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 dark:bg-gray-800 rounded w-full mb-4"
      />

      {filteredTransactions.map((t) => (
        <div
          key={t.id}
          className="flex justify-between items-center py-3 border-b"
        >
          <div>
            <p className="font-medium">{t.category}</p>
            <p className="text-sm text-gray-500">
              {t.date} {t.time && `• ${t.time}`}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <p
              className={
                t.type === "income" ? "text-green-500" : "text-red-500"
              }
            >
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </p>

            {role === "admin" && (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditData(t);
                    setOpen(true);
                  }}
                  className="text-blue-500 text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTransaction(t.id)}
                  className="text-red-500 text-sm"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}