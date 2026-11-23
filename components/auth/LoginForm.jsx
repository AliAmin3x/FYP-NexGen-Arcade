"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/lib/session-context";
import { afterLoginPath } from "@/lib/redirect";
import Alert from "../ui/Alert";
import Field from "../ui/Field";
import Spinner from "../ui/Spinner";

const DEMO_ROLES = [
  { role: "user", label: "Player" },
  { role: "developer", label: "Developer" },
  { role: "admin", label: "Admin" },
];

export default function LoginForm({ demoMode }) {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const { login, loginDemo } = useSession();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null);

  const finish = async (action, key) => {
    setBusy(key);
    setError("");
    try {
      const user = await action();
      router.push(afterLoginPath(user, next));
    } catch (err) {
      setError(err.message);
      setBusy(null);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    finish(() => login({ email: form.get("email"), password: form.get("password") }), "form");
  };

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="space-y-4">
        <Alert tone="error">{error}</Alert>
        <Field label="Email" htmlFor="email">
          <input id="email" name="email" type="email" autoComplete="email" required className="input" />
        </Field>
        <Field label="Password" htmlFor="password">
          <input id="password" name="password" type="password" autoComplete="current-password" required className="input" />
        </Field>
        <button type="submit" disabled={!!busy} className="btn btn-sunset btn-lg w-full">
          {busy === "form" && <Spinner />} Sign in
        </button>
      </form>

      <p className="text-center text-sm text-white/50">
        New here? <Link href={`/signup${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-white hover:text-sunset">Create an account</Link>
      </p>

      {demoMode && (
        <div className="border-t border-white/5 pt-6">
          <p className="eyebrow mb-3 text-center">Demo accounts</p>
          <div className="grid grid-cols-3 gap-2">
            {DEMO_ROLES.map(({ role, label }) => (
              <button key={role} onClick={() => finish(() => loginDemo(role), role)} disabled={!!busy} className="btn btn-outline btn-sm">
                {busy === role && <Spinner className="h-3 w-3" />} {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
