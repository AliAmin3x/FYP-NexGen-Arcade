"use client";
import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Alert from "@/components/ui/Alert";
import Field from "@/components/ui/Field";
import Spinner from "@/components/ui/Spinner";
import { api } from "@/lib/client-api";
import { useSession } from "@/lib/session-context";

function useFormAction(action) {
  const [status, setStatus] = useState({ busy: false, error: "", success: "" });
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ busy: true, error: "", success: "" });
    try {
      const success = await action(new FormData(form), form);
      setStatus({ busy: false, error: "", success });
    } catch (err) {
      setStatus({ busy: false, error: err.message, success: "" });
    }
  };
  return [status, submit];
}

export default function AccountPage() {
  const { user, setUser } = useSession();
  const editable = user && user.uid !== "admin" && !user.uid.startsWith("demo-");

  const [profile, saveProfile] = useFormAction(async (form) => {
    const { user } = await api("/api/auth/me", { method: "PATCH", body: { username: form.get("username") } });
    setUser(user);
    return "Profile updated";
  });

  const [password, savePassword] = useFormAction(async (form, el) => {
    if (form.get("newPassword") !== form.get("confirm")) throw new Error("New passwords don't match");
    await api("/api/auth/password", {
      method: "POST",
      body: { currentPassword: form.get("currentPassword"), newPassword: form.get("newPassword") },
    });
    el.reset();
    return "Password changed";
  });

  if (!user) return null;

  return (
    <>
      <PageHeader title="Profile" description="Your account details and password." />
      {!editable && <div className="mb-6"><Alert>This is a demo or system account, so its details can’t be changed.</Alert></div>}

      <div className="grid gap-6 xl:grid-cols-2">
        <form onSubmit={saveProfile} className="card space-y-4 p-6">
          <h2 className="heading text-2xl">Details</h2>
          <Field label="Username" htmlFor="username">
            <input id="username" name="username" defaultValue={user.username} required maxLength={40} disabled={!editable} className="input" />
          </Field>
          <Field label="Email" htmlFor="email" hint="Email can't be changed.">
            <input id="email" value={user.email} disabled className="input opacity-60" />
          </Field>
          <Field label="Account type">
            <p className="text-sm capitalize text-white/70">{user.role === "user" ? "Player" : user.role}</p>
          </Field>
          <Alert tone="error">{profile.error}</Alert>
          <Alert tone="success">{profile.success}</Alert>
          <button type="submit" disabled={!editable || profile.busy} className="btn btn-primary">
            {profile.busy && <Spinner />} Save
          </button>
        </form>

        <form onSubmit={savePassword} className="card space-y-4 p-6">
          <h2 className="heading text-2xl">Password</h2>
          <Field label="Current password" htmlFor="currentPassword">
            <input id="currentPassword" name="currentPassword" type="password" required autoComplete="current-password" disabled={!editable} className="input" />
          </Field>
          <Field label="New password" htmlFor="newPassword" hint="At least 8 characters">
            <input id="newPassword" name="newPassword" type="password" minLength={8} required autoComplete="new-password" disabled={!editable} className="input" />
          </Field>
          <Field label="Confirm new password" htmlFor="confirm">
            <input id="confirm" name="confirm" type="password" minLength={8} required autoComplete="new-password" disabled={!editable} className="input" />
          </Field>
          <Alert tone="error">{password.error}</Alert>
          <Alert tone="success">{password.success}</Alert>
          <button type="submit" disabled={!editable || password.busy} className="btn btn-primary">
            {password.busy && <Spinner />} Change password
          </button>
        </form>
      </div>
    </>
  );
}
