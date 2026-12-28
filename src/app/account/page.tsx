import type { Metadata } from "next";
import {
  BadgeCheck,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";

export const metadata: Metadata = {
  title: "Customer Account & Store Services | Vinayak Mobile",
  description:
    "Check warranty support, repair status via WhatsApp, store location details, and staff catalogue login at Vinayak Mobile.",
  alternates: { canonical: "/account" },
};

export default function AccountPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <TopBar />
      <MainHeader />
      <NavigationBar />

      <section className="bg-gradient-to-r from-[#870000] via-[#C90012] to-[#9E000E] px-4 py-7 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <span className="inline-block rounded-full bg-[#FFD000] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]">
            Customer &amp; Store Services
          </span>
          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            Vinayak Mobile Customer Desk
          </h1>
          <p className="mt-1 text-xs text-white/90 sm:text-sm">
            Direct WhatsApp support for bill copies, brand warranty help, repair updates &amp; store enquiries.
          </p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-3 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Customer Support Card */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A]">
              <MessageCircle className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-[#171717]">
              Bill, Warranty &amp; Purchase Support
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Need your GST invoice copy, brand warranty assistance, or live store availability for a new smartphone? Reach our counter desk directly on WhatsApp.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/919616931943?text=${encodeURIComponent(
                  "Hello Vinayak Mobile, I need help with my purchase / warranty / GST bill."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Message on WhatsApp</span>
              </a>
              <a
                href="tel:+919616931943"
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 px-4 py-2 text-xs font-extrabold text-[#171717]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C90012]" />
                <span>+91 9616931943</span>
              </a>
            </div>
          </div>

          {/* Repair Status Check Card */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Wrench className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-[#171717]">
              Repair Job Updates &amp; Booking
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Check the status of an ongoing phone repair or request an estimate for screen, battery, or charging port replacement.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/919616931943?text=${encodeURIComponent(
                  "Hello Vinayak Mobile, I want to check the repair status of my mobile."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#C90012] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#870000]"
              >
                <span>Check Repair on WhatsApp</span>
              </a>
              <Link
                href="/repairing"
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 px-4 py-2 text-xs font-extrabold text-[#171717]"
              >
                <span>View Repair Services</span>
              </Link>
            </div>
          </div>

          {/* Store Location & Quick Shortcuts */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#C90012]">
              <MapPin className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-[#171717]">
              Visit Vinayak Mobile Store
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Rampur, Jaunpur, Uttar Pradesh – 222203. Open daily for genuine smartphones, keypad phones, accessories, Bajaj Finserv EMI &amp; repairing.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/mobiles"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFD000] px-4 py-2 text-xs font-extrabold text-[#171717]"
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Browse Phones</span>
              </Link>
              <Link
                href="/offers"
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 px-4 py-2 text-xs font-extrabold text-[#171717]"
              >
                <BadgeCheck className="h-3.5 w-3.5 text-[#C90012]" />
                <span>EMI &amp; Offers</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Store Staff Portal Notice */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#C90012]" />
            <div>
              <h3 className="text-sm font-extrabold text-[#171717]">
                Store Owner / Staff Login
              </h3>
              <p className="text-xs text-neutral-600">
                Manage smartphone &amp; keypad catalogue inventory, pricing, and images.
              </p>
            </div>
          </div>
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#C90012] px-4 py-2 text-xs font-extrabold text-[#C90012] hover:bg-[#C90012] hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Staff Sign In</span>
          </Link>
        </div>
      </main>

      <StoreFooter />
    </div>
  );
}
