import { NextResponse } from "next/server";
import Order from "@/models/Order";
import { requireSession, route } from "@/lib/api";
import { ORDER_STATUS, PLATFORM_FEE } from "@/lib/constants";

// Paid sales of the signed-in developer's games, grouped per game.
export const GET = route(async (request) => {
  const session = await requireSession(request, ["developer", "admin"]);
  const rows = await Order.aggregate([
    { $match: { developerUid: session.uid, status: ORDER_STATUS.PAID } },
    { $group: { _id: "$game", sales: { $sum: 1 }, gross: { $sum: "$price" } } },
  ]);
  const byGame = Object.fromEntries(rows.map((r) => [r._id.toString(), { sales: r.sales, gross: r.gross }]));
  const gross = rows.reduce((s, r) => s + r.gross, 0);
  return NextResponse.json({
    byGame,
    sales: rows.reduce((s, r) => s + r.sales, 0),
    gross,
    earnings: Math.round(gross * (1 - PLATFORM_FEE)),
  });
});

export const dynamic = "force-dynamic";
