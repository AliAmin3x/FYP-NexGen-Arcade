"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/lib/session-context";
import { afterLoginPath } from "@/lib/redirect";
import Alert from "../ui/Alert";
import Field from "../ui/Field";
import Spinner from "../ui/Spinner";

const ACCOUNT_TYPES = [
  { value: "user", label: "Player", hint: "Buy and play games" },
  { value: "developer", label: "Developer", hint: "Publish your games" },
];

export default function SignupForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { signup } = useSession();
  const [role, setRole] = useState(params.get("type") === "developer" ? "developer" : "user");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (form.get("password") !== form.get("confirm")) {
      setError("Passwords don't match");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const user = await signup({
        username: form.get("username"),
        email: form.get("email"),
        password: form.get("password"),
        role,
      });
      router.push(afterLoginPath(user, params.get("next")));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Account type">
        {ACCOUNT_TYPES.map((t) => (
          <button key={t.value} type="button" role="radio" aria-checked={role === t.value} onClick={() => setRole(t.value)}
            className={`rounded-2xl border p-4 text-left transition ${role === t.value ? "border-sunset bg-sunset/10" : "border-white/10 hover:border-white/25"}`}>
            <span className="heading block text-xl">{t.label}</span>
            <span className="text-xs text-white/50">{t.hint}</span>
          </button>
        ))}
      </div>

      <Alert tone="error">{error}</Alert>
      <Field label={role === "developer" ? "Studio or display name" : "Username"} htmlFor="username">
        <input id="username" name="username" required maxLength={40} autoComplete="nickname" className="input" />
      </Field>
      <Field label="Email" htmlFor="email">
        <input id="email" name="email" type="email" required autoComplete="email" className="input" />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Password" htmlFor="password" hint="At least 8 characters">
          <input id="password" name="password" type="password" minLength={8} required autoComplete="new-password" className="input" />
        </Field>
        <Field label="Confirm" htmlFor="confirm">
          <input id="confirm" name="confirm" type="password" minLength={8} required autoComplete="new-password" className="input" />
        </Field>
      </div>
      <button type="submit" disabled={busy} className="btn btn-sunset btn-lg w-full">
        {busy && <Spinner />} Create account
      </button>
      <p className="text-center text-sm text-white/50">
        Already have an account? <Link href="/login" className="font-semibold text-white hover:text-sunset">Sign in</Link>
      </p>
    </form>
  );
}
