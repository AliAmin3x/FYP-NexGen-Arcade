import { NextResponse } from "next/server";
import User from "@/models/User";
import { badRequest, getSession, readJson, requireSession, route, toSessionUser, withSessionCookie } from "@/lib/api";
import { assertRealAccount } from "@/lib/validation";

export const GET = route(async (request) => {
  return NextResponse.json({ user: await getSession(request) });
}, { db: false });

export const PATCH = route(async (request) => {
  const session = await requireSession(request);
  assertRealAccount(session);
  const { username } = await readJson(request);
  if (!username?.trim()) throw badRequest("Username can't be empty");

  const user = await User.findByIdAndUpdate(
    session.uid,
    { username: username.trim() },
    { new: true, runValidators: true }
  );
  const sessionUser = toSessionUser(user);
  return withSessionCookie(NextResponse.json({ user: sessionUser }), sessionUser);
});

export const dynamic = "force-dynamic";
