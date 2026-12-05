import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      email,
      firstName,
      lastName,
      address,
      apartment,
      city,
      postalCode,
      country,
      phone,
      shippingMethod = "express",
      shippingCost = 0,
      subtotal,
      total,
      paymentMethod = "card",
      items,
    } = body;

    if (!email || !firstName || !lastName || !address || !city || !items || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Missing required order information." },
        { status: 400 }
      );
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `NOCHD-${randomSuffix}`;
    const trackingNumber = `TRK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    await db.insert(orders).values({
      id: orderId,
      email,
      firstName,
      lastName,
      address,
      apartment: apartment || "",
      city,
      postalCode: postalCode || "",
      country: country || "Algeria",
      phone: phone || "",
      shippingMethod,
      shippingCost: shippingCost.toFixed(2),
      subtotal: subtotal.toFixed(2),
      total: total.toFixed(2),
      status: "PROCESSING",
      trackingNumber,
      paymentMethod,
      items,
    });

    return NextResponse.json({
      success: true,
      order: {
        id: orderId,
        trackingNumber,
        status: "PROCESSING",
        total,
        email,
      },
    });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function GET() {
  try {
    const allOrders = await db.select().from(orders);
    return NextResponse.json({ success: true, orders: allOrders });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
