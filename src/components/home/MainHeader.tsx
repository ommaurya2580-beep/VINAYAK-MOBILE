import Link from "next/link";
import { SearchBar } from "./SearchBar";

export function MainHeader() {
  return (
    <header className="w-full bg-white border-b border-neutral-200/80">
      <div className="mx-auto flex h-[78px] max-w-[1480px] items-center justify-between gap-8 px-6">
        {/* Left: Vinayak Mobile Brand Logo matching Master Reference */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 group"
          aria-label="Vinayak Mobile Home"
        >
          <div className="relative flex h-[48px] w-[38px] items-center justify-center">
            <svg
              viewBox="0 0 42 54"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <g transform="rotate(-8 21 27)">
                <rect
                  x="6"
                  y="3"
                  width="30"
                  height="48"
                  rx="5.5"
                  stroke="#C90012"
                  strokeWidth="3.2"
                  fill="#FFFFFF"
                />
                <line
                  x1="15"
                  y1="8.5"
                  x2="27"
                  y2="8.5"
                  stroke="#C90012"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M14 23C16.5 18 22.5 15 28 16.5"
                  stroke="#C90012"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="21" cy="43.5" r="2" fill="#C90012" />
              </g>
            </svg>
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-[26px] font-extrabold tracking-tight text-[#C90012] leading-[1.05]">
              विनायक मोबाइल
            </span>
            <div className="mt-1 flex items-center gap-2">
              <span className="h-[1.5px] flex-1 bg-neutral-700/70" />
              <span className="text-[13px] font-bold tracking-wide text-[#171717]">
                Vinayak Mobile
              </span>
              <span className="h-[1.5px] flex-1 bg-neutral-700/70" />
            </div>
          </div>
        </Link>

        {/* Center: Large Search Bar */}
        <div className="flex flex-1 justify-center">
          <SearchBar />
        </div>

        {/* Right: Intentionally clean (no Cart, Delivery, Track Order, or unapproved Account controls) */}
        <div className="hidden w-[220px] shrink-0 xl:block" aria-hidden="true" />
      </div>
    </header>
  );
}
