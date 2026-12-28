"use client";

import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useRef, useState } from "react";

interface SearchSuggestion {
  label: string;
  category: string;
  targetId: string;
  href?: string;
}

const DEMO_SUGGESTIONS: SearchSuggestion[] = [
  { label: "Apple iPhone Smartphones", category: "Brand", targetId: "shop-by-brand", href: "/mobiles/apple" },
  { label: "Samsung Galaxy 5G Phones", category: "Brand", targetId: "shop-by-brand", href: "/mobiles/samsung" },
  { label: "OnePlus Nord & Flagships", category: "Brand", targetId: "shop-by-brand", href: "/mobiles/oneplus" },
  { label: "Realme Smartphones", category: "Brand", targetId: "shop-by-brand", href: "/mobiles/realme" },
  { label: "Vivo Camera Phones", category: "Brand", targetId: "shop-by-brand", href: "/mobiles/vivo" },
  { label: "OPPO Smartphones", category: "Brand", targetId: "shop-by-brand", href: "/mobiles/oppo" },
  { label: "Motorola 5G Smartphones", category: "Brand", targetId: "shop-by-brand", href: "/mobiles/motorola" },
  { label: "Xiaomi / Redmi Phones", category: "Brand", targetId: "shop-by-brand", href: "/mobiles/xiaomi" },
  { label: "All Smartphones & 5G Models", category: "Catalogue", targetId: "latest-smartphones", href: "/mobiles" },
  { label: "Keypad Phones (Nokia, itel, Lava, JioBharat)", category: "Keypad", targetId: "shop-by-brand", href: "/mobiles?category=keypad" },
  { label: "Fast Chargers & Data Cables", category: "Accessories", targetId: "product-categories" },
  { label: "TWS Earbuds & Bluetooth Speakers", category: "Audio", targetId: "product-categories" },
  { label: "Smartwatches & Fitness Bands", category: "Smartwatch", targetId: "product-categories" },
  { label: "Mobile Covers & Tempered Glass", category: "Accessories", targetId: "product-categories" },
  { label: "Display & Battery Repairing", category: "Repairing", targetId: "product-categories" },
];

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return DEMO_SUGGESTIONS.slice(0, 6);
    return DEMO_SUGGESTIONS.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed)
    ).slice(0, 7);
  }, [query]);

  function handleSelect(item: SearchSuggestion) {
    setQuery(item.label);
    setIsOpen(false);
    if (item.href) {
      router.push(item.href);
      return;
    }
    const target = document.getElementById(item.targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push(`/#${item.targetId}`);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setIsOpen(true);
      return;
    }
    setIsOpen(false);
    router.push(`/mobiles?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-[640px]">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search Vinayak Mobile catalogue"
        className="flex h-[40px] w-full items-center overflow-hidden rounded-full border border-neutral-300 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-all focus-within:border-[#C90012] focus-within:ring-2 focus-within:ring-[#C90012]/15 lg:h-[44px]"
      >
        <input
          type="search"
          enterKeyHint="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setFeedback(null);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => {
            setTimeout(() => setIsOpen(false), 180);
          }}
          placeholder="Search for mobiles, accessories, brands..."
          className="h-full min-w-0 flex-1 bg-transparent pl-4 pr-2 text-[13px] text-[#171717] placeholder:text-neutral-500 focus:outline-none lg:pl-5 lg:pr-3 lg:text-[14px]"
          aria-label="Search for mobiles, accessories, brands"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFeedback(null);
            }}
            className="mr-1.5 flex h-6 w-6 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}

        <button
          type="submit"
          className="flex h-full w-[58px] shrink-0 items-center justify-center rounded-r-full bg-[#C90012] text-white transition-colors hover:bg-[#870000] cursor-pointer"
          aria-label="Search"
        >
          <Search className="h-[18px] w-[18px]" strokeWidth={2.3} />
        </button>
      </form>

      {isOpen && (
        <div className="absolute left-0 right-0 top-[49px] z-50 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-neutral-100 bg-neutral-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            <span>{query.trim() ? "Matching Suggestions" : "Popular Searches"}</span>
            <span className="rounded bg-[#FFD500]/30 px-1.5 py-0.5 text-[10px] font-bold text-[#171717]">
              QUICK JUMP
            </span>
          </div>
          {filtered.length > 0 ? (
            <ul className="divide-y divide-neutral-100">
              {filtered.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelect(item);
                    }}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-[13.5px] text-[#171717] transition-colors hover:bg-red-50/60"
                  >
                    <span className="flex items-center gap-2.5">
                      <Search className="h-3.5 w-3.5 text-neutral-400" />
                      <span className="font-medium">{item.label}</span>
                    </span>
                    <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
                      {item.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-[13px] text-neutral-500">
              No quick matches found. Press Enter or{" "}
              <a
                href={`https://wa.me/919616931943?text=${encodeURIComponent(
                  `Hello Vinayak Mobile, I am looking for: ${query}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#C90012] underline"
              >
                ask us directly on WhatsApp
              </a>
              .
            </div>
          )}
        </div>
      )}

      {feedback && (
        <div
          role="status"
          className="absolute left-0 right-0 top-[49px] z-40 flex items-center justify-between rounded-lg border border-[#FFD500] bg-amber-50 px-3.5 py-2 text-[12.5px] text-[#171717] shadow-md"
        >
          <span>{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="ml-3 text-neutral-500 hover:text-[#171717]"
            aria-label="Dismiss search notice"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
