import { ROLE_HOME } from "./auth";

/** Where to send a user after signing in: a safe local `next` path, or their role's home. */
export function afterLoginPath(user, next) {
  if (next && next.startsWith("/") && !next.startsWith("//")) return next;
  return ROLE_HOME[user.role] || "/";
}
