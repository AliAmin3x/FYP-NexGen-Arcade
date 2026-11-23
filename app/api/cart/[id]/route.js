import { NextResponse } from "next/server";
import Cart from "@/models/Cart";
import { assertObjectId, requireSession, route } from "@/lib/api";

// `id` is the game id.
export const DELETE = route(async (request, { params }) => {
  const session = await requireSession(request);
  assertObjectId(params.id);
  await Cart.deleteOne({ uid: session.uid, game: params.id });
  return NextResponse.json({ ok: true });
});
