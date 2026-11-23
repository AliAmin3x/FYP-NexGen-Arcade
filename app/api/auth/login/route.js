import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import { HttpError, badRequest, readJson, route, toSessionUser, withSessionCookie } from "@/lib/api";
import { safeEqual } from "@/lib/validation";

const ADMIN_USER = { uid: "admin", username: "Admin", role: "admin" };

export const POST = route(async (request) => {
  const { email, password } = await readJson(request);
  if (!email || !password) throw badRequest("Enter your email and password");
  const normalizedEmail = String(email).trim().toLowerCase();

  // The platform admin is configured through environment variables rather than stored in the DB.
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  if (adminEmail && process.env.ADMIN_PASSWORD && normalizedEmail === adminEmail) {
    if (!safeEqual(password, process.env.ADMIN_PASSWORD)) throw new HttpError(401, "Invalid email or password");
    const admin = { ...ADMIN_USER, email: adminEmail };
    return withSessionCookie(NextResponse.json({ user: admin }), admin);
  }

  const user = await User.findOne({ email: normalizedEmail }).select("+password");
  if (!user || !(await passwordMatches(user, password))) {
    throw new HttpError(401, "Invalid email or password");
  }

  const sessionUser = toSessionUser(user);
  return withSessionCookie(NextResponse.json({ user: sessionUser }), sessionUser);
});

async function passwordMatches(user, password) {
  if (user.password.startsWith("$2")) return bcrypt.compare(password, user.password);

  // Legacy account created before passwords were hashed: compare once, then upgrade the hash.
  if (!safeEqual(password, user.password)) return false;
  user.password = await bcrypt.hash(password, 10);
  await user.save();
  return true;
}
