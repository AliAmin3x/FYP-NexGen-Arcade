import PageHeader from "@/components/ui/PageHeader";
import GameForm from "@/components/GameForm";

export const metadata = { title: "Upload game" };

export default function NewGamePage() {
  return (
    <>
      <PageHeader title="Upload game" description="Your game is reviewed by an admin before it appears in the store." />
      <GameForm />
    </>
  );
}
