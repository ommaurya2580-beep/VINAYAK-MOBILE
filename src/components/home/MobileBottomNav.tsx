"use client";

import { Grid2X2, Home, Tag, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  {
    label: "Home",
    href: "/",
    icon: Home,
    match: (path: string) => path === "/",
  },
  {
    label: "Categories",
    href: "/categories",
    icon: Grid2X2,
    match: (path: string) =>
      path.startsWith("/categories") ||
      path.startsWith("/mobiles") ||
      path.startsWith("/accessories") ||
      path.startsWith("/laptops-tablets") ||
      path.startsWith("/repairing"),
  },
  {
    label: "Offers",
    href: "/offers",
    icon: Tag,
    match: (path: string) => path.startsWith("/offers"),
  },
  {
    label: "Account",
    href: "/account",
    icon: User,
    match: (path: string) => path.startsWith("/account"),
  },
];

export function MobileBottomNav() {
  const pathname = usePathname() || "/";
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-gradient-to-r from-[#870000] via-[#C90012] to-[#870000] text-white shadow-[0_-4px_18px_rgba(0,0,0,0.2)] lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="mx-auto grid h-[62px] max-w-lg grid-cols-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.match(pathname);
          return (
            <Link
              key={item.label}
              href={item.href}
              className="relative flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors"
            >
              <Icon
                className={`h-5 w-5 transition-transform duration-200 ${
                  isActive ? "scale-110 text-[#FFD000]" : "text-white/90"
                }`}
                strokeWidth={isActive ? 2.4 : 2}
              />
              <span className={isActive ? "text-[#FFD000]" : "text-white/95"}>
                {item.label}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 h-[3px] w-9 rounded-full bg-[#FFD000]"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
