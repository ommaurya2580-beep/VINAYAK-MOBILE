import type { Metadata } from "next";
import {
  BadgePercent,
  CreditCard,
  MessageCircle,
  Phone,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";
import { SmartphoneCard } from "@/components/mobiles/SmartphoneCard";
import { querySmartphones } from "@/lib/smartphones-repo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Offers, EMI & Exchange Deals | Vinayak Mobile",
  description:
    "Best smartphone offers, Bajaj Finserv Easy EMI options, and old phone exchange value at Vinayak Mobile, Rampur (Jaunpur).",
  alternates: { canonical: "/offers" },
};

export default async function OffersPage() {
  const dealsResult = await querySmartphones({
    sort: "discount",
    page: 1,
    limit: 16,
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <TopBar />
      <MainHeader />
      <NavigationBar />

      {/* Offers Header */}
      <section className="bg-gradient-to-r from-[#870000] via-[#C90012] to-[#9E000E] px-4 py-7 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <span className="inline-block rounded-full bg-[#FFD000] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]">
            Special Store Offers &amp; Finance
          </span>
          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            Best Deals, Easy EMI &amp; Exchange at Vinayak Mobile
          </h1>
          <p className="mt-1 max-w-2xl text-xs text-white/90 sm:text-sm">
            Confirm live in-store cashback, Bajaj Finserv zero/low down-payment EMI, and instant old phone exchange bonuses directly via WhatsApp or at our Rampur store.
          </p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1440px] flex-1 space-y-8 px-3 py-6 sm:px-6 lg:px-8">
        {/* EMI + Exchange Highlight Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#005AFF]">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-[#171717] sm:text-lg">
                  Bajaj Finserv &amp; Easy EMI Options
                </h2>
                <p className="text-xs text-neutral-600">
                  Instant approval in-store on smartphones, laptops &amp; tablets
                </p>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-neutral-700 sm:text-sm">
              <li>&bull; Easy monthly instalments across major smartphone brands</li>
              <li>&bull; UPI, Credit/Debit Card EMI, Cash &amp; Finance supported</li>
              <li>&bull; Carry Aadhaar, PAN &amp; bank details for quick KYC verification</li>
            </ul>
            <a
              href={`https://wa.me/919616931943?text=${encodeURIComponent(
                "Hello Vinayak Mobile, I want to check Easy EMI options and eligibility for buying a phone."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#C90012] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#870000]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Check EMI Eligibility on WhatsApp</span>
            </a>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <RefreshCw className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-[#171717] sm:text-lg">
                  Old Mobile Exchange Bonus
                </h2>
                <p className="text-xs text-neutral-600">
                  Upgrade your smartphone at Vinayak Mobile with fair trade-in value
                </p>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-neutral-700 sm:text-sm">
              <li>&bull; Bring your working smartphone + original box/bill (if available)</li>
              <li>&bull; Instant in-store inspection &amp; fair valuation against any new model</li>
              <li>&bull; Additional upgrade offers on select Samsung, Vivo, OPPO &amp; OnePlus models</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/919616931943?text=${encodeURIComponent(
                  "Hello Vinayak Mobile, I want to know the exchange value for my current phone."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Get Exchange Quote on WhatsApp</span>
              </a>
              <a
                href="tel:+919616931943"
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-extrabold text-[#171717] hover:border-[#C90012]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C90012]" />
                <span>Call Store</span>
              </a>
            </div>
          </div>
        </div>

        {/* Highest Discount Products from D1 */}
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <BadgePercent className="h-5 w-5 text-[#C90012]" />
              <h2 className="text-lg font-extrabold text-[#171717] sm:text-xl">
                Top Price Drop &amp; Deal Models
              </h2>
            </div>
            <Link
              href="/mobiles?sort=discount"
              className="text-xs font-extrabold text-[#C90012] hover:underline"
            >
              View All Discounted Phones →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {dealsResult.items.map((phone) => (
              <SmartphoneCard key={phone.id} phone={phone} />
            ))}
          </div>
        </section>
      </main>

      <StoreFooter />
    </div>
  );
}
