import React, { useMemo } from "react";
import { Wallet } from "lucide-react";
import TransactionItem from "./TransactionItem.jsx";
import { formatDateHeading } from "../utils/format.js";

export default function TransactionList({ transactions, loaded, onDelete }) {
  const grouped = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
    const groups = {};
    sorted.forEach((t) => {
      const key = new Date(t.date).toDateString();
      if (!groups[key]) groups[key] = [];
      groups[key].push(t);
    });
    return Object.entries(groups);
  }, [transactions]);

  return (
    <div style={{ flex: 1, padding: "10px 20px 100px" }}>
      <div style={{ fontSize: 15, fontWeight: 700, margin: "12px 0 8px", color: "#1A1A2E" }}>
        Transactions
      </div>

      {!loaded && (
        <div style={{ textAlign: "center", color: "#9CA3AF", padding: "40px 0", fontSize: 14 }}>
          Loading…
        </div>
      )}

      {loaded && transactions.length === 0 && (
        <div
          style={{
            textAlign: "center",
            color: "#9CA3AF",
            padding: "48px 20px",
            fontSize: 14,
            background: "#fff",
            borderRadius: 16,
            border: "1px solid #EEF1F6",
          }}
        >
          <Wallet size={30} style={{ marginBottom: 10, opacity: 0.4 }} />
          <div>No transactions yet.</div>
          <div>Tap "Add expense" or "Add income" to get started.</div>
        </div>
      )}

      {grouped.map(([dateKey, txs]) => (
        <div key={dateKey} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#9AA3B2", margin: "10px 4px 6px" }}>
            {formatDateHeading(txs[0].date)}
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              border: "1px solid #EEF1F6",
              overflow: "hidden",
            }}
          >
            {txs.map((t, i) => (
              <TransactionItem
                key={t.id}
                transaction={t}
                isLast={i === txs.length - 1}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
