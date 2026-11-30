import React from "react";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

function quickBtnStyle() {
  return {
    flex: 1,
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: "#fff",
    color: "#1A1A2E",
    border: "1px solid #E7EAF3",
    borderRadius: 14,
    padding: "10px 14px",
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "pointer",
  };
}

export default function QuickActions({ onAddExpense, onAddIncome }) {
  return (
    <div style={{ display: "flex", gap: 12, padding: "18px 20px 6px" }}>
      <button onClick={onAddExpense} style={quickBtnStyle()}>
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "#FDECEC",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ArrowUpRight size={16} color="#EA4335" strokeWidth={2.4} />
        </span>
        Add expense
      </button>
      <button onClick={onAddIncome} style={quickBtnStyle()}>
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "#E6F4EA",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ArrowDownLeft size={16} color="#34A853" strokeWidth={2.4} />
        </span>
        Add income
      </button>
    </div>
  );
}
