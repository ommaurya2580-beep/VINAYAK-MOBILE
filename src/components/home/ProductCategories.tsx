import {
  Cable,
  Headphones,
  Laptop,
  ShieldCheck,
  Smartphone,
  Tablet,
  Watch,
  Wrench,
} from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  {
    name: "Smartphones",
    subtitle: "iPhone & 5G Android",
    icon: Smartphone,
    href: "/mobiles",
  },
  {
    name: "Laptops",
    subtitle: "Student & Office",
    icon: Laptop,
    href: "/laptops-tablets",
  },
  {
    name: "Tablets",
    subtitle: "iPad & Android Tabs",
    icon: Tablet,
    href: "/laptops-tablets?type=tablet",
  },
  {
    name: "Chargers & Cables",
    subtitle: "Original Fast Adapters",
    icon: Cable,
    href: "/accessories?cat=chargers",
  },
  {
    name: "Audio & Speakers",
    subtitle: "TWS, Neckband & JBL",
    icon: Headphones,
    href: "/accessories?cat=audio",
  },
  {
    name: "Smartwatches",
    subtitle: "AMOLED & Calling",
    icon: Watch,
    href: "/accessories?cat=smartwatch",
  },
  {
    name: "Covers & Glass",
    subtitle: "Cases & 9H Protection",
    icon: ShieldCheck,
    href: "/accessories?cat=covers",
  },
  {
    name: "Mobile Repairing",
    subtitle: "Display, Battery & Port",
    icon: Wrench,
    href: "/repairing",
  },
];

export function ProductCategories() {
  return (
    <section
      id="product-categories"
      aria-label="Product Categories"
      className="w-full border-t border-neutral-200/80 bg-[#F8F8F8] py-7 sm:py-8"
    >
      <div className="mx-auto max-w-[1480px] px-3 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
          <div className="flex items-center gap-2.5">
            <span className="h-6 w-1 rounded-full bg-[#C90012]" aria-hidden="true" />
            <h2 className="text-[18px] font-extrabold tracking-tight text-[#171717] sm:text-[21px]">
              Product Categories
            </h2>
          </div>
          <span className="text-[12px] font-medium text-neutral-600 sm:text-[13px]">
            All essentials available in-store at Rampur, Jaunpur
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5 xl:grid-cols-8">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={cat.href}
                className="group flex flex-col items-center rounded-xl border border-neutral-200 bg-white px-3 py-3.5 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C90012]/50 hover:shadow-md sm:py-4"
              >
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-[#C90012] transition-colors group-hover:bg-[#C90012] group-hover:text-white sm:mb-2.5 sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <span className="text-[12.5px] font-bold text-[#171717] sm:text-[13.5px]">
                  {cat.name}
                </span>
                <span className="mt-0.5 text-[11px] text-neutral-500 sm:text-[11.5px]">
                  {cat.subtitle}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
