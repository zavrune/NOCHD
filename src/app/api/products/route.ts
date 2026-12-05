import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { INITIAL_PRODUCTS } from "@/lib/productsData";
import { eq } from "drizzle-orm";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const featuredOnly = searchParams.get("featured") === "true";

  try {
    let dbProducts = await db.select().from(products);
    
    // Auto-seed if DB table is currently empty
    if (dbProducts.length === 0) {
      for (const p of INITIAL_PRODUCTS) {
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
        }).catch(() => {});
      }
      dbProducts = await db.select().from(products);
    }

    let items = dbProducts.map((p) => ({
      ...p,
      price: parseFloat(p.price),
      specs: p.specs || {},
      sizes: (p.sizes as string[]) || ["S", "M", "L", "XL"],
      gallery: (p.gallery as string[]) || [p.mainImage],
    }));

    if (category && category !== "all") {
      items = items.filter((item) => item.category.toLowerCase() === category.toLowerCase());
    }

    if (featuredOnly) {
      items = items.filter((item) => item.featured);
    }

    return NextResponse.json({ success: true, products: items });
  } catch (err) {
    console.error("Products API error:", err);
    // Fallback to static list if DB fails
    let fallback = INITIAL_PRODUCTS;
    if (category && category !== "all") {
      fallback = fallback.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (featuredOnly) {
      fallback = fallback.filter((p) => p.featured);
    }
    return NextResponse.json({ success: true, products: fallback });
  }
}
