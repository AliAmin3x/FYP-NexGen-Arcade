import { NextResponse } from "next/server";
import "@/models/Game"; // registers the model used by populate("game")
import Order from "@/models/Order";
import { assertObjectId, badRequest, readJson, requireSession, route, serialize } from "@/lib/api";
import { ORDER_STATUS } from "@/lib/constants";
import { findPurchasableGame } from "@/lib/games";
import { getOwnedGameIds } from "@/lib/store";

export const GET = route(async (request) => {
  const session = await requireSession(request);
  const orders = await Order.find({ uid: session.uid, status: ORDER_STATUS.PAID })
    .sort({ createdAt: -1 })
    .populate("game")
    .lean();
  return NextResponse.json(
    orders.filter((o) => o.game).map((o) => ({ id: o._id.toString(), acquiredAt: o.createdAt, game: serialize(o.game) }))
  );
});

// Claim a free game straight into the library without going through the cart.
export const POST = route(async (request) => {
  const session = await requireSession(request);
  const { gameId } = await readJson(request);
  assertObjectId(gameId);
  const game = await findPurchasableGame(gameId);
  if (game.price !== 0) throw badRequest("Only free games can be claimed");
  if ((await getOwnedGameIds(session.uid)).has(String(game._id))) throw badRequest("Already in your library");

  await Order.create({
    uid: session.uid,
    game: game._id,
    title: game.title,
    price: 0,
    developerUid: game.uid,
    method: "free",
    status: ORDER_STATUS.PAID,
  });
  return NextResponse.json({ ok: true }, { status: 201 });
});

export const dynamic = "force-dynamic";
