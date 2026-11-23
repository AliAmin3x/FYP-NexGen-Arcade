import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import { badRequest, readJson, route, toSessionUser, withSessionCookie } from "@/lib/api";
import { validateCredentials } from "@/lib/validation";

export const POST = route(async (request) => {
  const { username, email, password, role } = await readJson(request);
  validateCredentials({ email, password });
  if (!username?.trim()) throw badRequest("Pick a username");
  if (role && !["user", "developer"].includes(role)) throw badRequest("Invalid account type");

  const normalizedEmail = email.trim().toLowerCase();
  if (await User.exists({ email: normalizedEmail })) {
    throw badRequest("An account with this email already exists");
  }

  const user = await User.create({
    username: username.trim(),
    email: normalizedEmail,
    password: await bcrypt.hash(password, 10),
    role: role || "user",
  });

  const sessionUser = toSessionUser(user);
  return withSessionCookie(NextResponse.json({ user: sessionUser }, { status: 201 }), sessionUser);
});
