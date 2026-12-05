import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const res = await db.select().from(orders).where(eq(orders.id, id.toUpperCase()));
    if (res.length > 0) {
      return NextResponse.json({ success: true, order: res[0] });
    }
    return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
