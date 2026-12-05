import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AmbientSoundscape from "@/components/AmbientSoundscape";

export const metadata: Metadata = {
  title: "A-NOCHD — WINTER 001 // AFTER DARK",
  description: "THE CITY SLEEPS. WE STAY AWAKE. Underground luxury streetwear fashion collection inspired by the city after dark.",
  keywords: ["streetwear", "A-NOCHD", "underground fashion", "dark streetwear", "Winter 001", "After Dark"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-black text-zinc-100 antialiased selection:bg-white selection:text-black font-sans min-h-screen flex flex-col justify-between overflow-x-hidden">
        <CartProvider>
          <AmbientSoundscape />
          <Header />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
