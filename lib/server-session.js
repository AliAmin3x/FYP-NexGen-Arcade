import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "./auth";

/** The signed-in user for server components, or null. */
export async function getCurrentUser() {
  return verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
}
