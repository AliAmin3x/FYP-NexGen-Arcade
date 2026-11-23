import { NextResponse } from "next/server";
import Game from "@/models/Game";
import { HttpError, getSession, readJson, requireSession, route, serialize } from "@/lib/api";
import { pickGameFields } from "@/lib/games";

const SORTS = {
  newest: { createdAt: -1 },
  price_asc: { price: 1, createdAt: -1 },
  price_desc: { price: -1, createdAt: -1 },
  title: { title: 1 },
};

/**
 * Public catalogue: only approved games.
 * ?scope=mine   — the signed-in developer's own games (any status)
 * ?status=X     — admins only, filter by moderation status
 */
export const GET = route(async (request) => {
  const params = request.nextUrl.searchParams;
  const filter = { status: "Approved" };

  if (params.get("scope") === "mine") {
    const session = await requireSession(request, ["developer", "admin"]);
    delete filter.status;
    filter.uid = session.uid;
  } else if (params.has("status")) {
    const session = await getSession(request);
    if (session?.role !== "admin") throw new HttpError(403, "You don't have access to this");
    const status = params.get("status");
    if (status === "all") delete filter.status;
    else filter.status = status;
  }

  if (params.get("type")) filter.type = params.get("type");
  if (params.get("category")) filter.category = params.get("category");
  if (params.get("free") === "1") filter.price = 0;
  const q = params.get("q")?.trim();
  if (q) filter.title = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };

  const limit = Math.min(Number(params.get("limit")) || 0, 100);
  let query = Game.find(filter).sort(SORTS[params.get("sort")] || SORTS.newest);
  if (limit) query = query.limit(limit);

  const games = await query.lean();
  return NextResponse.json(games.map(serialize));
});

export const POST = route(async (request) => {
  const session = await requireSession(request, ["developer", "admin"]);
  const data = pickGameFields(await readJson(request));
  const game = await Game.create({
    ...data,
    uid: session.uid,
    developerName: session.username,
    status: "Pending",
  });
  return NextResponse.json(serialize(game.toObject()), { status: 201 });
});

export const dynamic = "force-dynamic";
