import { NextResponse } from "next/server";
import { HttpError, badRequest, readJson, route, withSessionCookie } from "@/lib/api";

// One-click demo accounts for presentations. Disabled unless DEMO_MODE=true.
const DEMO_USERS = {
  user: { uid: "demo-player", email: "player@demo.nexgen", username: "Demo Player", role: "user" },
  developer: { uid: "demo-developer", email: "developer@demo.nexgen", username: "Demo Studio", role: "developer" },
  admin: { uid: "demo-admin", email: "admin@demo.nexgen", username: "Demo Admin", role: "admin" },
};

export const POST = route(async (request) => {
  if (process.env.DEMO_MODE !== "true") throw new HttpError(404, "Not found");
  const { role } = await readJson(request);
  const user = DEMO_USERS[role];
  if (!user) throw badRequest("Unknown demo role");
  return withSessionCookie(NextResponse.json({ user }), user);
}, { db: false });
