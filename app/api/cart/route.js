import { NextResponse } from "next/server";
import Cart from "@/models/Cart";
import { assertObjectId, badRequest, readJson, requireSession, route } from "@/lib/api";
import { findPurchasableGame } from "@/lib/games";
import { getOwnedGameIds, listCart } from "@/lib/store";

export const GET = route(async (request) => {
  const session = await requireSession(request);
  return NextResponse.json(await listCart(session.uid));
});

export const POST = route(async (request) => {
  const session = await requireSession(request);
  const { gameId } = await readJson(request);
  assertObjectId(gameId);
  const game = await findPurchasableGame(gameId);

  if ((await getOwnedGameIds(session.uid)).has(String(game._id))) {
    throw badRequest("You already own this game");
  }
  await Cart.updateOne({ uid: session.uid, game: game._id }, { $setOnInsert: { uid: session.uid, game: game._id } }, { upsert: true });
  return NextResponse.json(await listCart(session.uid), { status: 201 });
});

export const dynamic = "force-dynamic";
