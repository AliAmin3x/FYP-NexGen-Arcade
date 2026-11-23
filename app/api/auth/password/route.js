import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import { HttpError, readJson, requireSession, route } from "@/lib/api";
import { assertRealAccount, safeEqual, validatePassword } from "@/lib/validation";

export const POST = route(async (request) => {
  const session = await requireSession(request);
  assertRealAccount(session);
  const { currentPassword, newPassword } = await readJson(request);
  validatePassword(newPassword);

  const user = await User.findById(session.uid).select("+password");
  const ok = user && user.password.startsWith("$2")
    ? await bcrypt.compare(currentPassword || "", user.password)
    : Boolean(user) && safeEqual(currentPassword, user.password);
  if (!ok) throw new HttpError(400, "Current password is incorrect");

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();
  return NextResponse.json({ ok: true });
});
