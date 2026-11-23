"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiPackage } from "react-icons/fi";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import Alert from "@/components/ui/Alert";
import OrdersTable from "@/components/OrdersTable";
import { useFetch } from "@/lib/use-fetch";

export default function OrdersPage() {
  const { data, error, loading } = useFetch("/api/orders");
  const submitted = useSearchParams().get("submitted");

  return (
    <>
      <PageHeader title="Orders" description="Every purchase and claim on your account." />
      <div className="mb-6 space-y-3">
        {submitted && <Alert tone="success">Payment submitted. Your games unlock once an admin confirms the transaction.</Alert>}
        <Alert tone="error">{error?.message}</Alert>
      </div>
      {loading && !data ? (
        <div className="skeleton h-64" />
      ) : data?.length ? (
        <OrdersTable orders={data} />
      ) : (
        data && <EmptyState icon={FiPackage} title="No orders yet" action={<Link href="/games" className="btn btn-primary">Browse games</Link>} />
      )}
    </>
  );
}
