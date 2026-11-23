"use client";
import { FiBarChart2, FiCheckSquare, FiCreditCard } from "react-icons/fi";
import AreaShell from "@/components/layout/AreaShell";

const ITEMS = [
  { href: "/admin", label: "Game review", icon: FiCheckSquare },
  { href: "/admin/payments", label: "Payments", icon: FiCreditCard },
  { href: "/admin/revenue", label: "Revenue", icon: FiBarChart2 },
];

export default function AdminLayout({ children }) {
  return <AreaShell title="Admin" items={ITEMS}>{children}</AreaShell>;
}
