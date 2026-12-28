import {
  CreditCard,
  Headset,
  IndianRupee,
  ShieldCheck,
  Wrench,
} from "lucide-react";

const DESKTOP_TRUST_ITEMS = [
  {
    title: "Genuine Products",
    subtitle: "Only",
    icon: ShieldCheck,
  },
  {
    title: "Best Prices",
    subtitle: "& Offers",
    icon: IndianRupee,
    isCircle: true,
  },
  {
    title: "Multiple Payment",
    subtitle: "Options",
    icon: CreditCard,
  },
  {
    title: "After-Sales",
    subtitle: "Support",
    icon: Headset,
  },
];

const MOBILE_TRUST_ITEMS = [
  { title: "Genuine Products Only", icon: ShieldCheck, isCircle: false },
  { title: "Best Prices & Offers", icon: IndianRupee, isCircle: true },
  { title: "Easy EMI Options", icon: CreditCard, isCircle: false },
  { title: "Expert Repairing", icon: Wrench, isCircle: false },
  { title: "After-Sales Support", icon: Headset, isCircle: false },
];

export function TrustFeatures() {
  return (
    <section
      aria-label="Vinayak Mobile Trust Guarantees"
      className="w-full bg-white lg:border-y lg:border-neutral-200 lg:shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
    >
      {/* Desktop (1024px+): Preserved 100% identically */}
      <div className="mx-auto hidden max-w-[1480px] grid-cols-4 divide-x divide-neutral-200/80 px-6 py-4 lg:grid">
        {DESKTOP_TRUST_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center justify-center gap-3.5 px-4 py-1"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center text-[#C90012] ${
                  item.isCircle ? "rounded-full border-2 border-[#C90012]" : ""
                }`}
              >
                <Icon
                  className={item.isCircle ? "h-5 w-5" : "h-8 w-8"}
                  strokeWidth={1.85}
                />
              </div>
              <div className="leading-tight">
                <p className="text-[14.5px] font-bold text-[#171717]">
                  {item.title}
                </p>
                <p className="text-[13.5px] font-medium text-neutral-600">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet (< 1024px): Compact 5-item Strip matching Mobile Reference */}
      <div className="px-3 py-2 sm:px-5 lg:hidden">
        <div className="mx-auto grid max-w-4xl grid-cols-5 divide-x divide-neutral-200/80 rounded-2xl border border-neutral-200 bg-white px-1 py-2.5 shadow-[0_3px_14px_rgba(201,0,18,0.07)] sm:px-3">
          {MOBILE_TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center justify-start px-1 text-center"
              >
                <div
                  className={`mb-1 flex h-7 w-7 items-center justify-center text-[#C90012] sm:h-8 sm:w-8 ${
                    item.isCircle ? "rounded-full border-2 border-[#C90012]" : ""
                  }`}
                >
                  <Icon
                    className={
                      item.isCircle ? "h-3.5 w-3.5 sm:h-4 sm:w-4" : "h-5 w-5 sm:h-6 sm:w-6"
                    }
                    strokeWidth={2}
                  />
                </div>
                <span className="text-[9.5px] font-bold leading-[1.2] text-[#171717] sm:text-xs">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
