import { NextResponse } from "next/server";
import { badRequest, route } from "@/lib/api";
import { getDiscount } from "@/lib/promo";

// Lets the cart preview a promo code. The discount is applied again server-side at checkout.
export const GET = route(async (request) => {
  const code = request.nextUrl.searchParams.get("code");
  const discount = getDiscount(code);
  if (!discount) throw badRequest("That promo code isn't valid");
  return NextResponse.json({ code: code.trim().toUpperCase(), discount });
}, { db: false });

export const dynamic = "force-dynamic";
