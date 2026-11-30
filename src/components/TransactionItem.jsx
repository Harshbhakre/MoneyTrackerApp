import React from "react";
import { Trash2 } from "lucide-react";
import { findCategory } from "../data/categories.js";
import { formatMoney } from "../utils/format.js";

export default function TransactionItem({ transaction, isLast, onDelete }) {
  const cat = findCategory(transaction.type, transaction.category);
  const Icon = cat.icon;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 14px",
        borderBottom: isLast ? "none" : "1px solid #F2F4F8",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: cat.color + "1F",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon size={18} color={cat.color} strokeWidth={2.2} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 14.5,
            fontWeight: 600,
            color: "#1A1A2E",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {transaction.note || cat.label}
        </div>
        <div style={{ fontSize: 12, color: "#9AA3B2", marginTop: 1 }}>{cat.label}</div>
      </div>
      <div
        style={{
          fontSize: 14.5,
          fontWeight: 700,
          color: transaction.type === "income" ? "#34A853" : "#1A1A2E",
          flexShrink: 0,
        }}
      >
        {transaction.type === "income" ? "+" : "-"}₹{formatMoney(transaction.amount)}
      </div>
      <button
        onClick={() => onDelete(transaction.id)}
        aria-label="Delete transaction"
        style={{
          border: "none",
          background: "transparent",
          cursor: "pointer",
          color: "#C7CCD6",
          padding: 4,
          display: "flex",
        }}
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
