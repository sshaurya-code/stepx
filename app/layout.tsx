import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "StepX — Comfort, Confidence & Performance In Every Step",
  description:
    "StepX is India's Gen Z foot comfort & performance brand. Shop height insoles, sports insoles, premium socks, and recovery accessories.",
  keywords: "insoles, height insoles, sports insoles, compression socks, foot comfort, StepX",
  openGraph: {
    title: "StepX — Walk Taller. Perform Better.",
    description: "Premium foot comfort & performance products for modern India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="bg-[#0a0a0a] text-white antialiased">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
