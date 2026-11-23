import { NextResponse } from "next/server";
import Game from "@/models/Game";
import { HttpError, assertObjectId, badRequest, getSession, notFound, readJson, requireSession, route, serialize } from "@/lib/api";
import { canManageGame, pickGameFields } from "@/lib/games";
import { GAME_STATUSES } from "@/lib/constants";

async function loadGame(id) {
  assertObjectId(id);
  const game = await Game.findById(id).lean();
  if (!game) throw notFound("Game not found");
  return game;
}

export const GET = route(async (request, { params }) => {
  const game = await loadGame(params.id);
  if (game.status !== "Approved" && !canManageGame(await getSession(request), game)) {
    throw notFound("Game not found");
  }
  return NextResponse.json(serialize(game));
});

/**
 * Admins may change `status`. Owners may edit listing fields; an edit sends the game back for review.
 */
export const PATCH = route(async (request, { params }) => {
  const session = await requireSession(request, ["developer", "admin"]);
  const game = await loadGame(params.id);
  if (!canManageGame(session, game)) throw new HttpError(403, "You can only edit your own games");

  const body = await readJson(request);
  const update = pickGameFields(body, { partial: true });

  if (body.status !== undefined) {
    if (session.role !== "admin") throw new HttpError(403, "Only admins can change a game's status");
    if (!GAME_STATUSES.includes(body.status)) throw badRequest("Unknown status");
    update.status = body.status;
  } else if (Object.keys(update).length && session.role !== "admin") {
    update.status = "Pending";
  }

  const updated = await Game.findByIdAndUpdate(game._id, update, { new: true, runValidators: true }).lean();
  return NextResponse.json(serialize(updated));
});

export const DELETE = route(async (request, { params }) => {
  const session = await requireSession(request, ["developer", "admin"]);
  const game = await loadGame(params.id);
  if (!canManageGame(session, game)) throw new HttpError(403, "You can only delete your own games");
  await Game.deleteOne({ _id: game._id });
  return NextResponse.json({ ok: true });
});

export const dynamic = "force-dynamic";
