import { pgTable, text, timestamp, integer, boolean, numeric, uuid, jsonb } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  subtitle: text("subtitle"),
  collection: text("collection").notNull().default("WINTER 001 — AFTER DARK"),
  category: text("category").notNull(), // hoodies, t-shirts, outerwear, pants, accessories
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: numeric("original_price", { precision: 10, scale: 2 }),
  description: text("description").notNull(),
  quote: text("quote"), // Conceptual quote e.g. "MADE FOR THE HOURS WHEN THE CITY STOPS WATCHING."
  specs: jsonb("specs").$type<{
    weight?: string;
    material?: string;
    fit?: string;
    origin?: string;
    details?: string[];
  }>(),
  sizes: jsonb("sizes").$type<string[]>().notNull(),
  mainImage: text("main_image").notNull(),
  secondaryImage: text("secondary_image"),
  gallery: jsonb("gallery").$type<string[]>().notNull(),
  inStock: boolean("in_stock").notNull().default(true),
  stockCount: integer("stock_count").notNull().default(50),
  featured: boolean("featured").notNull().default(false),
  limitedEditionNumber: text("limited_edition_number"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: text("id").primaryKey(), // e.g. NOCHD-8921
  email: text("email").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  address: text("address").notNull(),
  apartment: text("apartment"),
  city: text("city").notNull(),
  postalCode: text("postal_code").notNull(),
  country: text("country").notNull(),
  phone: text("phone"),
  shippingMethod: text("shipping_method").notNull().default("express"),
  shippingCost: numeric("shipping_cost", { precision: 10, scale: 2 }).notNull().default("0.00"),
  subtotal: numeric("subtotal", { precision: 10, scale: 2 }).notNull(),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("PROCESSING"), // PROCESSING, SHIPPED, DELIVERED
  trackingNumber: text("tracking_number"),
  paymentMethod: text("payment_method").notNull().default("card"),
  items: jsonb("items").$type<
    {
      productId: string;
      productName: string;
      productSlug: string;
      size: string;
      quantity: number;
      price: number;
      image: string;
    }[]
  >().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterSubscriptions = pgTable("newsletter_subscriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
