import { badRequest } from "./api";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePassword(password) {
  if (typeof password !== "string" || password.length < 8) {
    throw badRequest("Password must be at least 8 characters");
  }
}

export function validateCredentials({ email, password }) {
  if (typeof email !== "string" || !EMAIL_RE.test(email.trim())) throw badRequest("Enter a valid email address");
  validatePassword(password);
}

/** Demo and env-configured admin sessions have no user document to update. */
export function assertRealAccount(session) {
  if (session.uid === "admin" || session.uid.startsWith("demo-")) {
    throw badRequest("This account can't be edited");
  }
}

/** Constant-time string comparison. */
export function safeEqual(a, b) {
  const x = String(a ?? "");
  const y = String(b ?? "");
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    diff |= (x.charCodeAt(i) || 0) ^ (y.charCodeAt(i) || 0);
  }
  return diff === 0;
}
