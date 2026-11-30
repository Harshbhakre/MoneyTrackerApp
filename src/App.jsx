import React, { useState, useEffect, useMemo } from "react";
import BalanceCard from "./components/BalanceCard.jsx";
import QuickActions from "./components/QuickActions.jsx";
import TransactionList from "./components/TransactionList.jsx";
import FabButton from "./components/FabButton.jsx";
import AddTransactionModal from "./components/AddTransactionModal.jsx";
import { loadTransactions, createTransaction, deleteTransaction as apiDeleteTransaction } from "./utils/api.js";
import AIChat from "./components/AIChat.jsx";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [addType, setAddType] = useState("expense");
  const [saveError, setSaveError] = useState(false);

  // Load saved transactions from the backend once on startup
  useEffect(() => {
    loadTransactions()
      .then((data) => {
        setTransactions(data);
        setSaveError(false);
      })
      .catch(() => setSaveError(true))
      .finally(() => setLoaded(true));
  }, []);

  async function addTransaction(tx) {
    try {
      const saved = await createTransaction(tx);
      setTransactions([saved, ...transactions]);
      setSaveError(false);
      setShowAdd(false);
    } catch (e) {
      setSaveError(true);
    }
  }

  async function deleteTransaction(id) {
    try {
      await apiDeleteTransaction(id);
      setTransactions(transactions.filter((t) => t.id !== id));
      setSaveError(false);
    } catch (e) {
      setSaveError(true);
    }
  }

  const balance = useMemo(
    () => transactions.reduce((sum, t) => sum + (t.type === "income" ? t.amount : -t.amount), 0),
    [transactions]
  );

  const totals = useMemo(() => {
    const now = new Date();
    const thisMonth = transactions.filter((t) => {
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const income = thisMonth.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expense = thisMonth.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { income, expense };
  }, [transactions]);

  function openAdd(type) {
    setAddType(type);
    setShowAdd(true);
  }

  return (
    <div 
      style={{
        background: "#F4F6FA",
        minHeight: "100vh",
        maxWidth: 420,
        margin: "0 auto",
        color: "#1A1A2E",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <AIChat />

      <BalanceCard balance={balance} income={totals.income} expense={totals.expense} />

      <QuickActions onAddExpense={() => openAdd("expense")} onAddIncome={() => openAdd("income")} />

      <TransactionList transactions={transactions} loaded={loaded} onDelete={deleteTransaction} />

      {saveError && (
        <div style={{ fontSize: 12, color: "#EA4335", textAlign: "center", marginBottom: 10 }}>
          Couldn't reach the server. Make sure the backend is running (see backend/README.md).
        </div>
      )}

      <FabButton onClick={() => openAdd("expense")} />

      {showAdd && (
        <AddTransactionModal
          type={addType}
          setType={setAddType}
          onClose={() => setShowAdd(false)}
          onSave={addTransaction}
        />
      )}
    </div>
  );
}
