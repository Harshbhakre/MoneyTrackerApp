// Talks to the FastAPI backend instead of saving to the browser.
// Make sure the backend is running (see backend/README.md) before using this.

const API_BASE_URL = "https://mtrackerbackend.vercel.app/";

export async function loadTransactions() {
  const res = await fetch(`https://mtrackerbackend.vercel.app/transactions`);
  if (!res.ok) throw new Error("Failed to load transactions");
  return res.json();
}

export async function createTransaction(transaction) {
  const res = await fetch(`https://mtrackerbackend.vercel.app/transactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transaction),
  });
  if (!res.ok) throw new Error("Failed to save transaction");
  return res.json();
}

export async function deleteTransaction(id) {
  const res = await fetch(`https://mtrackerbackend.vercel.app/transactions/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete transaction");
}
