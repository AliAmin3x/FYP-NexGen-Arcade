import { NextResponse } from "next/server";
import Favorite from "@/models/Favorite";
import { assertObjectId, readJson, requireSession, route } from "@/lib/api";
import { findPurchasableGame } from "@/lib/games";
import { listWishlist } from "@/lib/store";

export const GET = route(async (request) => {
  const session = await requireSession(request);
  return NextResponse.json(await listWishlist(session.uid));
});

export const POST = route(async (request) => {
  const session = await requireSession(request);
  const { gameId } = await readJson(request);
  assertObjectId(gameId);
  const game = await findPurchasableGame(gameId);
  await Favorite.updateOne({ uid: session.uid, game: game._id }, { $setOnInsert: { uid: session.uid, game: game._id } }, { upsert: true });
  return NextResponse.json(await listWishlist(session.uid), { status: 201 });
});

export const dynamic = "force-dynamic";
