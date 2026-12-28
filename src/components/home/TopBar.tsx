import { MapPin, Phone } from "lucide-react";

export function TopBar() {
  return (
    <div className="w-full border-b border-white/10 bg-gradient-to-r from-[#870000] via-[#A3000B] to-[#870000] text-white">
      <div className="mx-auto flex min-h-[34px] max-w-[1480px] items-center justify-center px-3 py-1 text-[11px] font-medium sm:text-[12px] lg:h-10 lg:justify-between lg:px-6 lg:py-0 lg:text-[13px]">
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 lg:justify-start lg:gap-3">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFD000] lg:text-white" strokeWidth={2.2} />
            <span>Rampur, Jaunpur, Uttar Pradesh – 222203</span>
          </div>
          <span className="text-white/40" aria-hidden="true">
            |
          </span>
          <span className="text-white/95">Since 2018</span>
        </div>

        <div className="hidden items-center gap-3.5 lg:flex">
          <a
            href="tel:+919616931943"
            className="flex items-center gap-1.5 text-white transition-colors hover:text-[#FFD500]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
            <span className="tracking-wide">+91 9616931943</span>
          </a>
          <span className="text-white/40" aria-hidden="true">
            |
          </span>
          <a
            href="https://wa.me/919616931943"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1 text-[12.5px] font-semibold text-white shadow-sm transition-all hover:bg-[#1EB857] hover:shadow"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            >
              <path d="M12.031 2C6.51 2 2.018 6.492 2.018 12.013c0 1.766.462 3.49 1.339 5.012L2 22l5.098-1.336a9.975 9.975 0 0 0 4.933 1.3h.004c5.52 0 10.013-4.492 10.013-10.013C22.048 6.492 17.552 2 12.031 2Zm5.83 14.23c-.246.693-1.44 1.326-1.995 1.404-.507.072-1.163.103-1.876-.123-.432-.137-.986-.321-1.693-.627-2.977-1.287-4.92-4.294-5.069-4.492-.149-.198-1.21-1.61-1.21-3.071 0-1.461.766-2.18 1.038-2.477.272-.298.594-.372.792-.372.198 0 .396.002.569.01.183.009.428-.07.67.512.248.594.842 2.054.916 2.203.074.149.124.322.025.52-.099.198-.149.322-.297.495-.149.174-.313.388-.446.52-.149.148-.304.31-.13.607.173.297.772 1.273 1.658 2.063 1.14 1.016 2.101 1.331 2.398 1.48.297.149.47.124.644-.074.173-.198.742-.866.94-1.163.198-.298.396-.248.668-.149.273.099 1.732.817 2.03.965.297.149.495.223.569.347.074.124.074.718-.172 1.411Z" />
            </svg>
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
