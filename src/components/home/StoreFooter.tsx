import { MapPin, Phone } from "lucide-react";

export function StoreFooter() {
  return (
    <footer
      id="store-location"
      className="w-full border-t border-neutral-200 bg-[#870000] text-white"
    >
      <div className="mx-auto flex max-w-[1480px] flex-col items-center justify-between gap-3.5 px-4 py-5 text-center text-[13px] lg:flex-row lg:px-6 lg:text-left lg:text-[13.5px]">
        <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start lg:gap-3">
          <span className="font-extrabold tracking-wide text-[#FFD500]">
            विनायक मोबाइल • Vinayak Mobile
          </span>
          <span className="hidden text-white/40 sm:inline">|</span>
          <span className="inline-flex items-center gap-1.5 text-white/95">
            <MapPin className="h-4 w-4 shrink-0 text-[#FFD500]" />
            <span>Rampur, Jaunpur, Uttar Pradesh – 222203 (Since 2018)</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-4">
          <a
            href="tel:+919616931943"
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#FFD500]"
          >
            <Phone className="h-4 w-4 text-[#FFD500]" />
            <span>+91 9616931943</span>
          </a>
          <a
            href="https://wa.me/919616931943"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#FFD500] px-4 py-1.5 text-[12.5px] font-bold text-[#171717] transition-colors hover:bg-[#ffe142]"
          >
            WhatsApp Store Enquiry
          </a>
        </div>
      </div>
    </footer>
  );
}
