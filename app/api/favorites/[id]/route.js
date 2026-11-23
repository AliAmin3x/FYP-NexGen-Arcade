import { NextResponse } from "next/server";
import Favorite from "@/models/Favorite";
import { assertObjectId, requireSession, route } from "@/lib/api";

// `id` is the game id, so the heart toggle doesn't need to know the wishlist entry id.
export const DELETE = route(async (request, { params }) => {
  const session = await requireSession(request);
  assertObjectId(params.id);
  await Favorite.deleteOne({ uid: session.uid, game: params.id });
  return NextResponse.json({ ok: true });
});
