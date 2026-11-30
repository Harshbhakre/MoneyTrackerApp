import React from "react";
import { Plus } from "lucide-react";

export default function FabButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Add transaction"
      style={{
        position: "fixed",
        bottom: 24,
        right: "calc(50% - 210px + 20px)",
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "#4285F4",
        border: "none",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 6px 18px rgba(66,133,244,0.4)",
        cursor: "pointer",
      }}
    >
      <Plus size={26} strokeWidth={2.4} />
    </button>
  );
}
