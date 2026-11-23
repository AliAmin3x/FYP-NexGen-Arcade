"use client";
import { FiPackage, FiUser } from "react-icons/fi";
import AreaShell from "@/components/layout/AreaShell";

const ITEMS = [
  { href: "/account", label: "Profile", icon: FiUser },
  { href: "/account/orders", label: "Orders", icon: FiPackage },
];

export default function AccountLayout({ children }) {
  return <AreaShell title="Account" items={ITEMS}>{children}</AreaShell>;
}
