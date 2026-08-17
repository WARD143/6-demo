import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, IBM_Plex_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import FloatingCart from "@/components/menu/FloatingCart";
import { CartProvider } from "@/lib/store/CartContext";
import "./globals.css";

const fontDisplay = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
});

const fontUi = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ui",
});

const fontUtility = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-utility",
});

export const metadata: Metadata = {
  title: "NOMA & CO. | Premium Café",
  description: "Specialty coffee, thoughtful plates and a place worth staying for.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontUi.variable} ${fontUtility.variable}`}
    >
      <body>
        <CartProvider>
          <Navbar />
          {children}
          <FloatingCart />
        </CartProvider>
      </body>
    </html>
  );
}
