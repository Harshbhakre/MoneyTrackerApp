import React from "react";
import { Wallet, TrendingUp, TrendingDown, IndianRupee,Sparkles } from "lucide-react";
import { formatMoney } from "../utils/format.js";

export default function BalanceCard({ balance, income, expense }) {
  return (
    <div 
      style={{
        background: "linear-gradient(135deg, #4285F4 0%, #3367D6 100%)",
        padding: "28px 20px 32px",
        color: "#fff",
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
        boxShadow: "0 8px 24px rgba(66,133,244,0.25)",
      }}
    >
            
      


<div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
  <div
    style={{
      width: 32,
      height: 32,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Wallet size={17} strokeWidth={2.2} />
  </div>
  <span style={{ fontSize: 14, fontWeight: 500, opacity: 0.9, letterSpacing: 0.2 }}>
    My Wallet
  </span>

  <a 
    href="https://mayafrontend.vercel.app/?ref=mt"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with our AI"
    title="Chat with our AI"
    style={{
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: 6,
      background: "rgba(255,255,255,0.2)",
      border: "1px solid rgba(255,255,255,0.25)",
      color: "#fff",
      textDecoration: "none",
      fontSize: 13,
      fontWeight: 600,
      padding: "6px 12px",
      borderRadius: 20,
    }}
  >
    <Sparkles size={14} strokeWidth={2.2} />
    AI
  </a>
</div>

      <div style={{ marginTop: 18 }}>
        <div style={{ fontSize: 13, opacity: 0.85, fontWeight: 500 }}>Total balance</div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 2, marginTop: 4 }}>
          <IndianRupee size={26} strokeWidth={2.4} style={{ marginTop: 6 }} />
          <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1 }}>
            {formatMoney(balance)}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
        <div
          style={{
            flex: 1,
            background: "rgba(255,255,255,0.15)",
            borderRadius: 14,
            padding: "10px 14px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, opacity: 0.9 }}>
            <TrendingUp size={14} /> Income
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>
            ₹{formatMoney(income)}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            background: "rgba(255,255,255,0.15)",
            borderRadius: 14,
            padding: "10px 14px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, opacity: 0.9 }}>
            <TrendingDown size={14} /> Expense
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>
            ₹{formatMoney(expense)}
          </div>
        </div>
      </div>
    </div>
  );
}
