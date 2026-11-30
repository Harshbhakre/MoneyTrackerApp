import React, { useState, useEffect } from "react";
import { X, IndianRupee } from "lucide-react";
import { CATEGORIES } from "../data/categories.js";

const labelStyle = {
  display: "block",
  fontSize: 12.5,
  fontWeight: 600,
  color: "#6B7280",
  marginBottom: 6,
};

export default function AddTransactionModal({ type, setType, onClose, onSave }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[type][0].id);
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [error, setError] = useState("");

  useEffect(() => {
    setCategory(CATEGORIES[type][0].id);
  }, [type]);

  function handleSave() {
    const amt = parseFloat(amount);
    if (!amount || isNaN(amt) || amt <= 0) {
      setError("Enter a valid amount");
      return;
    }
    onSave({
      type,
      amount: amt,
      category,
      note: note.trim(),
      date: new Date(date).toISOString(),
    });
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(20,24,36,0.45)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        zIndex: 50,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          width: "100%",
          maxWidth: 420,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          padding: "20px 20px 28px",
          maxHeight: "88vh",
          overflowY: "auto",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#1A1A2E" }}>Add transaction</div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              border: "none",
              background: "#F2F4F8",
              borderRadius: "50%",
              width: 30,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={16} color="#6B7280" />
          </button>
        </div>

        <div style={{ display: "flex", background: "#F2F4F8", borderRadius: 12, padding: 4, marginBottom: 18 }}>
          {["expense", "income"].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              style={{
                flex: 1,
                border: "none",
                borderRadius: 9,
                padding: "9px 0",
                fontSize: 13.5,
                fontWeight: 700,
                cursor: "pointer",
                background: type === t ? "#fff" : "transparent",
                color: type === t ? (t === "income" ? "#34A853" : "#EA4335") : "#9AA3B2",
                boxShadow: type === t ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                textTransform: "capitalize",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        <label style={labelStyle}>Amount</label>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            border: "1px solid #E7EAF3",
            borderRadius: 14,
            padding: "10px 14px",
            marginBottom: 16,
          }}
        >
          <IndianRupee size={18} color="#9AA3B2" />
          <input
            type="number"
            inputMode="decimal"
            placeholder="0.00"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError("");
            }}
            style={{
              border: "none",
              outline: "none",
              fontSize: 20,
              fontWeight: 700,
              marginLeft: 8,
              width: "100%",
              color: "#1A1A2E",
            }}
          />
        </div>
        {error && <div style={{ color: "#EA4335", fontSize: 12.5, marginTop: -10, marginBottom: 14 }}>{error}</div>}

        <label style={labelStyle}>Category</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {CATEGORIES[type].map((c) => {
            const Icon = c.icon;
            const active = category === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 12px",
                  borderRadius: 20,
                  border: active ? `1.5px solid ${c.color}` : "1px solid #E7EAF3",
                  background: active ? c.color + "1A" : "#fff",
                  color: active ? c.color : "#5B6472",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <Icon size={14} />
                {c.label}
              </button>
            );
          })}
        </div>

        <label style={labelStyle}>Note (optional)</label>
        <input
          type="text"
          placeholder="e.g. Lunch with friends"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{
            border: "1px solid #E7EAF3",
            borderRadius: 14,
            padding: "10px 14px",
            fontSize: 14,
            width: "100%",
            marginBottom: 16,
            outline: "none",
            color: "#1A1A2E",
            boxSizing: "border-box",
          }}
        />

        <label style={labelStyle}>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{
            border: "1px solid #E7EAF3",
            borderRadius: 14,
            padding: "10px 14px",
            fontSize: 14,
            width: "100%",
            marginBottom: 22,
            outline: "none",
            color: "#1A1A2E",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={handleSave}
          style={{
            width: "100%",
            border: "none",
            borderRadius: 14,
            padding: "14px 0",
            fontSize: 15,
            fontWeight: 700,
            color: "#fff",
            background: type === "income" ? "#34A853" : "#4285F4",
            cursor: "pointer",
          }}
        >
          Save transaction
        </button>
      </div>
    </div>
  );
}
