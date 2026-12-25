import { CreditCard, Headset, IndianRupee, ShieldCheck } from "lucide-react";

const TRUST_ITEMS = [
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

export function TrustFeatures() {
  return (
    <section
      aria-label="Vinayak Mobile Trust Guarantees"
      className="w-full border-y border-neutral-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
    >
      <div className="mx-auto grid max-w-[1480px] grid-cols-4 divide-x divide-neutral-200/80 px-6 py-4">
        {TRUST_ITEMS.map((item) => {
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
    </section>
  );
}
