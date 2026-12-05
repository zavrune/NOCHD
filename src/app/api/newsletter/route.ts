import { NextResponse } from "next/server";
import { db } from "@/db";
import { newsletterSubscriptions } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ success: false, error: "Invalid email" }, { status: 400 });
    }

    await db.insert(newsletterSubscriptions).values({ email }).catch(() => {
      // Ignore duplicates
    });

    return NextResponse.json({ success: true, message: "Subscribed to Nocturnal Dispatch." });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
