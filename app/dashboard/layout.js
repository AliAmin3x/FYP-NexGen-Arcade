"use client";
import { FiGrid, FiPlusSquare } from "react-icons/fi";
import AreaShell from "@/components/layout/AreaShell";

const ITEMS = [
  { href: "/dashboard", label: "My games", icon: FiGrid },
  { href: "/dashboard/games/new", label: "Upload game", icon: FiPlusSquare },
];

export default function DashboardLayout({ children }) {
  return <AreaShell title="Developer" items={ITEMS}>{children}</AreaShell>;
}
