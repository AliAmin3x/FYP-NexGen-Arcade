import { NextResponse } from "next/server";
import Order from "@/models/Order";
import { requireSession, route, serialize } from "@/lib/api";
import { ORDER_STATUS } from "@/lib/constants";

// The signed-in user's order history. Abandoned card checkouts are hidden.
export const GET = route(async (request) => {
  const session = await requireSession(request);
  const orders = await Order.find({ uid: session.uid, status: { $ne: ORDER_STATUS.AWAITING_PAYMENT } })
    .sort({ createdAt: -1 })
    .lean();
  return NextResponse.json(orders.map((o) => ({ ...serialize(o), game: o.game?.toString() })));
});

export const dynamic = "force-dynamic";
