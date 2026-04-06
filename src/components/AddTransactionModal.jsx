import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function AddTransactionModal({ onClose, editData }) {
  const { addTransaction, updateTransaction, role } = useApp();

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  const [error, setError] = useState("");

  // Prefill data for edit
  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  // Restrict access (Viewer cannot use)
  if (role !== "admin") return null;

  // Submit
  const handleSubmit = () => {
    if (!form.date || !form.amount || !form.category) {
      setError("All fields are required");
      return;
    }

    if (form.amount <= 0) {
      setError("Amount must be greater than 0");
      return;
    }

    if (editData) {
      updateTransaction(form);
    } else {
      addTransaction({
        ...form,
        id: Date.now(),
        amount: Number(form.amount),
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      
      {/* Modal Box */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg w-96">

        <h2 className="text-lg font-semibold mb-4">
          {editData ? "Edit Transaction" : "Add Transaction"}
        </h2>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}

        {/* Date */}
        <label className="text-sm">Date</label>
        <input
          type="date"
          className="border p-2 w-full mb-3 rounded"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        {/* Amount */}
        <label className="text-sm">Amount</label>
        <input
          type="number"
          className="border p-2 w-full mb-3 rounded"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        {/* Category */}
        <label className="text-sm">Category</label>
        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="e.g. Food, Salary"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        {/* Type */}
        <label className="text-sm">Type</label>
        <select
          className="border p-2 w-full mb-4 rounded"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="w-full border py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-500 text-white py-2 rounded"
          >
            {editData ? "Update" : "Add"}
          </button>
        </div>

      </div>
    </div>
  );
}