import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { INITIAL_PRODUCTS } from "@/lib/productsData";
import { eq } from "drizzle-orm";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const res = await db.select().from(products).where(eq(products.slug, slug));
    if (res.length > 0) {
      const p = res[0];
      return NextResponse.json({
        success: true,
        product: {
          ...p,
          price: parseFloat(p.price),
          specs: p.specs || {},
          sizes: (p.sizes as string[]) || ["S", "M", "L", "XL"],
          gallery: (p.gallery as string[]) || [p.mainImage],
        },
      });
    }
  } catch (err) {
    console.error("Product slug DB error:", err);
  }

  const fallback = INITIAL_PRODUCTS.find((p) => p.slug === slug);
  if (fallback) {
    return NextResponse.json({ success: true, product: fallback });
  }

  return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
}
