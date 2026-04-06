import { createContext, useContext, useState } from "react";
import { initialTransactions } from "../data/mockData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [role, setRole] = useState("viewer");

  const addTransaction = (tx) => {
    setTransactions([...transactions, { ...tx, id: Date.now() }]);
  };

  const updateTransaction = (updatedTx) => {
  setTransactions(transactions.map(t =>
    t.id === updatedTx.id ? updatedTx : t
  ));
};

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider value={{ transactions, addTransaction, deleteTransaction, updateTransaction, role, setRole }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);