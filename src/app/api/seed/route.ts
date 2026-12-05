import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { INITIAL_PRODUCTS } from "@/lib/productsData";
import { eq } from "drizzle-orm";

export async function POST() {
  try {
    let count = 0;
    for (const p of INITIAL_PRODUCTS) {
      const existing = await db.select().from(products).where(eq(products.id, p.id));
      if (existing.length === 0) {
        await db.insert(products).values({
          id: p.id,
          slug: p.slug,
          name: p.name,
          subtitle: p.subtitle,
          collection: p.collection,
          category: p.category,
          price: p.price.toString(),
          description: p.description,
          quote: p.quote,
          specs: p.specs,
          sizes: p.sizes,
          mainImage: p.mainImage,
          secondaryImage: p.secondaryImage,
          gallery: p.gallery,
          inStock: p.inStock,
          stockCount: p.stockCount,
          featured: p.featured,
          limitedEditionNumber: p.limitedEditionNumber,
        });
        count++;
      }
    }

    return NextResponse.json({ success: true, seededCount: count });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function GET() {
  return POST();
}
