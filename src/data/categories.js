import {
  ShoppingBag,
  Utensils,
  Bus,
  Home,
  Zap,
  Heart,
  Gift,
  Briefcase,
  MoreHorizontal,
} from "lucide-react";

export const CATEGORIES = {
  expense: [
    { id: "food", label: "Food", icon: Utensils, color: "#FF6B6B" },
    { id: "shopping", label: "Shopping", icon: ShoppingBag, color: "#A78BFA" },
    { id: "transport", label: "Transport", icon: Bus, color: "#4285F4" },
    { id: "bills", label: "Bills", icon: Zap, color: "#F5A623" },
    { id: "home", label: "Home", icon: Home, color: "#34A853" },
    { id: "health", label: "Health", icon: Heart, color: "#EC4899" },
    { id: "other", label: "Other", icon: MoreHorizontal, color: "#9CA3AF" },
  ],
  income: [
    { id: "salary", label: "Salary", icon: Briefcase, color: "#34A853" },
    { id: "gift", label: "Gift", icon: Gift, color: "#F5A623" },
    { id: "other_income", label: "Other", icon: MoreHorizontal, color: "#9CA3AF" },
  ],
};

export function findCategory(type, id) {
  const list = CATEGORIES[type] || [];
  return list.find((c) => c.id === id) || list[list.length - 1];
}
