import { ArrowRight, Headphones, Smartphone, Store, Wrench } from "lucide-react";
import Link from "next/link";

const QUICK_ACCESS_CARDS = [
  {
    title: "Shop Mobiles",
    href: "/mobiles",
    bgClass: "from-[#FDF2F8] to-[#FCE7F3] border-[#FBCFE8]",
    iconBgClass: "bg-white text-[#C90012]",
    icon: Smartphone,
  },
  {
    title: "Accessories",
    href: "/accessories",
    bgClass: "from-[#F0F9FF] to-[#E0F2FE] border-[#BAE6FD]",
    iconBgClass: "bg-white text-[#0284C7]",
    icon: Headphones,
  },
  {
    title: "Repairing",
    href: "/repairing",
    bgClass: "from-[#FFFBEB] to-[#FEF3C7] border-[#FDE68A]",
    iconBgClass: "bg-white text-[#D97706]",
    icon: Wrench,
  },
  {
    title: "Visit Store",
    href: "/#store-location",
    bgClass: "from-[#F0FDF4] to-[#DCFCE7] border-[#BBF7D0]",
    iconBgClass: "bg-white text-[#C90012]",
    icon: Store,
  },
];

export function MobileQuickCategories() {
  return (
    <section
      aria-label="Quick Store Access"
      className="w-full bg-white px-3 pt-3.5 pb-2 sm:px-5 lg:hidden"
    >
      <div className="mx-auto grid max-w-4xl grid-cols-4 gap-2 sm:gap-3.5">
        {QUICK_ACCESS_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className={`group flex flex-col items-center justify-between rounded-2xl border bg-gradient-to-b ${card.bgClass} px-1.5 py-2.5 text-center shadow-xs transition-transform active:scale-95 sm:px-3 sm:py-3.5`}
            >
              <div
                className={`mb-2 flex h-10 w-10 items-center justify-center rounded-xl shadow-xs sm:h-12 sm:w-12 ${card.iconBgClass}`}
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
              </div>

              <div className="flex w-full items-center justify-center gap-1">
                <span className="text-[10.5px] font-extrabold leading-tight text-[#171717] sm:text-xs">
                  {card.title}
                </span>
                <span className="hidden h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C90012] text-white min-[380px]:inline-flex">
                  <ArrowRight className="h-2.5 w-2.5" strokeWidth={2.5} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
