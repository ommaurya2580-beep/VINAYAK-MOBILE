import type { Metadata } from "next";
import { MobileBottomNav } from "@/components/home/MobileBottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vinayak Mobile | Mobiles, Laptops, Accessories & Repairing — Rampur, Jaunpur",
  description:
    "Vinayak Mobile (Since 2018) — Trusted multi-brand smartphone, laptop, tablet, accessories & mobile repairing store in Rampur, Jaunpur, Uttar Pradesh – 222203.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white pb-[64px] text-[#171717] lg:pb-0">
        {children}
        <MobileBottomNav />
      </body>
    </html>
  );
}
