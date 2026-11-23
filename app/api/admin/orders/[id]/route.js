import { NextResponse } from "next/server";
import Order from "@/models/Order";
import { assertObjectId, badRequest, notFound, readJson, requireSession, route, serialize } from "@/lib/api";
import { ORDER_STATUS } from "@/lib/constants";

// Confirm or reject a wallet payment that is waiting for review.
export const PATCH = route(async (request, { params }) => {
  await requireSession(request, ["admin"]);
  assertObjectId(params.id);
  const { status } = await readJson(request);
  if (![ORDER_STATUS.PAID, ORDER_STATUS.REJECTED].includes(status)) throw badRequest("Unknown status");

  const order = await Order.findOneAndUpdate(
    { _id: params.id, status: ORDER_STATUS.PENDING_REVIEW },
    { status },
    { new: true }
  ).lean();
  if (!order) throw notFound("Order not found or already reviewed");
  return NextResponse.json({ ...serialize(order), game: order.game.toString() });
});
