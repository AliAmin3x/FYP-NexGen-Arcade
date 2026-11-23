"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Alert from "./ui/Alert";
import Field from "./ui/Field";
import Spinner from "./ui/Spinner";
import { api } from "@/lib/client-api";
import { CATEGORIES, LISTING_TYPES } from "@/lib/constants";
import { formatPrice } from "@/lib/format";

const EMPTY = { title: "", description: "", category: CATEGORIES[0], price: "", imageUrl: "", type: "recommended" };

/** Create or edit a game. Pass `game` to edit. */
export default function GameForm({ game }) {
  const router = useRouter();
  const [values, setValues] = useState(game ? { ...EMPTY, ...game, type: game.type === "free" ? "recommended" : game.type } : EMPTY);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [imageOk, setImageOk] = useState(true);

  const set = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (field === "imageUrl") setImageOk(true);
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const body = {
      title: values.title, description: values.description, category: values.category,
      price: Number(values.price), imageUrl: values.imageUrl, type: values.type,
    };
    try {
      await api(game ? `/api/games/${game.id}` : "/api/games", { method: game ? "PATCH" : "POST", body });
      router.push("/dashboard?saved=1");
      router.refresh();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const validImage = /^(https?:\/\/|\/)/.test(values.imageUrl) && imageOk;

  return (
    <form onSubmit={submit} className="grid items-start gap-6 xl:grid-cols-[1fr_300px]">
      <div className="card space-y-5 p-6">
        {game?.status === "Approved" && (
          <Alert>Saving changes sends this game back to the review queue. It stays hidden from the store until it’s approved again.</Alert>
        )}
        <Field label="Title" htmlFor="title">
          <input id="title" value={values.title} onChange={set("title")} required maxLength={80} className="input" />
        </Field>
        <Field label="Description" htmlFor="description" hint="What is the game, and why should someone play it?">
          <textarea id="description" value={values.description} onChange={set("description")} required rows={6} maxLength={2000} className="input resize-y" />
        </Field>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Genre" htmlFor="category">
            <select id="category" value={values.category} onChange={set("category")} className="input">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Price (Rs)" htmlFor="price" hint="Use 0 for a free game">
            <input id="price" type="number" min={0} step={1} value={values.price} onChange={set("price")} required className="input" />
          </Field>
          <Field label="Listing" htmlFor="type" hint="Featured games appear on the home page">
            <select id="type" value={values.type} onChange={set("type")} className="input">
              {LISTING_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Cover image URL" htmlFor="imageUrl" hint="A landscape image, at least 1280px wide" error={!imageOk ? "That image couldn't be loaded" : undefined}>
          <input id="imageUrl" type="text" inputMode="url" value={values.imageUrl} onChange={set("imageUrl")} required placeholder="https://…" className="input" />
        </Field>
        <Alert tone="error">{error}</Alert>
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className="btn btn-sunset">
            {busy && <Spinner />} {game ? "Save changes" : "Submit for review"}
          </button>
          <button type="button" onClick={() => router.back()} className="btn btn-ghost">Cancel</button>
        </div>
      </div>

      <div className="xl:sticky xl:top-24">
        <p className="eyebrow mb-3">Preview</p>
        <div className="card overflow-hidden">
          <div className="relative aspect-[4/5] bg-ink-800">
            {validImage ? (
              // Plain img: arbitrary preview URLs shouldn't go through the image optimiser.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={values.imageUrl} alt="" onError={() => setImageOk(false)} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-white/30">Cover image</div>
            )}
          </div>
          <div className="p-4">
            <p className="eyebrow">{values.category}</p>
            <p className="heading truncate text-2xl">{values.title || "Game title"}</p>
            <p className="font-display text-xl font-extrabold">{values.price === "" ? "—" : formatPrice(values.price)}</p>
          </div>
        </div>
      </div>
    </form>
  );
}
