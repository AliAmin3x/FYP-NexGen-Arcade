"use client";
import PageHeader from "@/components/ui/PageHeader";
import Alert from "@/components/ui/Alert";
import GameForm from "@/components/GameForm";
import { useFetch } from "@/lib/use-fetch";

export default function EditGamePage({ params }) {
  const { data: game, error, loading } = useFetch(`/api/games/${params.id}`);

  return (
    <>
      <PageHeader title="Edit game" description={game?.title} />
      <Alert tone="error">{error?.message}</Alert>
      {loading && !game ? <div className="skeleton h-96" /> : game && <GameForm game={game} />}
    </>
  );
}
