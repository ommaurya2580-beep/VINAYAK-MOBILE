"use client";

import {
  BatteryCharging,
  Camera,
  Cpu,
  ExternalLink,
  MessageCircle,
  MonitorSmartphone,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { buildSmartphoneWhatsAppUrl } from "@/lib/whatsapp";
import {
  SmartphoneRecord,
  formatINR,
  getAvailabilityMeta,
} from "@/types/smartphone";

interface SmartphoneCardProps {
  phone: SmartphoneRecord;
}

export function SmartphoneCard({ phone }: SmartphoneCardProps) {
  const availability = getAvailabilityMeta(phone.availability);
  const whatsappUrl = buildSmartphoneWhatsAppUrl({
    brand: phone.brand,
    model: phone.model,
    ram: phone.ram,
    storage: phone.storage,
  });
  const primaryImage =
    phone.images && phone.images.length > 0 ? phone.images[0] : null;
  const fullName = phone.model
    .toLowerCase()
    .startsWith(phone.brand.toLowerCase())
    ? phone.model
    : `${phone.brand} ${phone.model}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C90012]/35 hover:shadow-xl sm:rounded-2xl">
      {/* Studio Image Area */}
      <Link
        href={`/product/${phone.slug}`}
        className="relative flex h-[142px] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-neutral-50 to-white p-2.5 sm:h-[220px] sm:p-4"
      >
        {/* Top-left discount / new badge */}
        <div className="absolute left-2 top-2 z-10 flex flex-col gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
          {phone.discount > 0 && (
            <span className="inline-flex items-center rounded bg-[#FFD500] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#171717] shadow-xs sm:rounded-md sm:px-2.5 sm:text-[11px]">
              {phone.discount}% OFF
            </span>
          )}
          {phone.latest_arrival && (
            <span className="inline-flex items-center rounded bg-[#C90012] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white shadow-xs sm:rounded-md sm:px-2 sm:text-[10px]">
              New
            </span>
          )}
        </div>

        {/* Top-right 5G badge */}
        {phone.is_5g && (
          <span className="absolute right-2 top-2 z-10 rounded border border-neutral-200 bg-white/95 px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-[#171717] shadow-xs sm:right-3 sm:top-3 sm:rounded-md sm:px-2 sm:text-[10px]">
            5G
          </span>
        )}

        {primaryImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryImage}
            alt={`${fullName} (${phone.ram}, ${phone.storage})`}
            loading="lazy"
            className="h-full max-h-[120px] w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-[188px]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-dashed border-neutral-200 bg-neutral-50 px-2 text-center sm:rounded-xl sm:px-4">
            <div className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#C90012]/10 text-[#C90012] sm:mb-2 sm:h-12 sm:w-12">
              <Smartphone className="h-4 w-4 sm:h-6 sm:w-6" />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#C90012] sm:text-[11px]">
              Vinayak Mobile
            </span>
            <span className="mt-0.5 text-[10px] font-semibold text-neutral-600 line-clamp-2 sm:text-xs">
              {fullName}
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col border-t border-neutral-100 p-2.5 sm:p-4">
        {/* Brand + Colours */}
        <div className="flex items-center justify-between gap-1.5">
          <span className="truncate text-[10px] font-extrabold uppercase tracking-wider text-[#C90012] sm:text-[11px]">
            {phone.brand}
            <span className="hidden sm:inline"> &bull; {phone.series}</span>
          </span>
          {phone.colours && phone.colours.length > 0 && (
            <div
              className="hidden items-center gap-1 sm:flex"
              aria-label="Available colours"
            >
              {phone.colours.slice(0, 4).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="h-3.5 w-3.5 rounded-full border border-neutral-300 shadow-xs"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              {phone.colours.length > 4 && (
                <span className="text-[10px] font-semibold text-neutral-500">
                  +{phone.colours.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Model Name */}
        <Link
          href={`/product/${phone.slug}`}
          className="mt-0.5 text-[13px] font-extrabold leading-snug text-[#171717] transition-colors hover:text-[#C90012] line-clamp-1 sm:mt-1 sm:text-[16px]"
          title={fullName}
        >
          {fullName}
        </Link>

        {/* RAM & Storage Pills */}
        <div className="mt-1.5 flex flex-wrap items-center gap-1 sm:mt-2 sm:gap-1.5">
          <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] font-bold text-[#171717] sm:rounded-md sm:px-2 sm:text-[11px]">
            {phone.ram}
            <span className="hidden sm:inline"> RAM</span>
          </span>
          <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] font-bold text-[#171717] sm:rounded-md sm:px-2 sm:text-[11px]">
            {phone.storage}
            <span className="hidden sm:inline"> Storage</span>
          </span>
        </div>

        {/* Key Specs (Compact on mobile, complete 4 lines on sm+) */}
        <dl className="mt-2 space-y-1 text-[10.5px] text-neutral-600 sm:mt-3 sm:space-y-1.5 sm:text-[11.5px]">
          <div className="hidden items-center gap-2 sm:flex">
            <MonitorSmartphone className="h-3.5 w-3.5 shrink-0 text-[#C90012]" />
            <dd className="truncate" title={phone.display}>
              {phone.display}
            </dd>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Camera className="h-3 w-3 shrink-0 text-[#C90012] sm:h-3.5 sm:w-3.5" />
            <dd className="truncate" title={phone.rear_camera}>
              {phone.rear_camera}
            </dd>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <BatteryCharging className="h-3 w-3 shrink-0 text-[#C90012] sm:h-3.5 sm:w-3.5" />
            <dd className="truncate" title={phone.battery}>
              {phone.battery}
            </dd>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Cpu className="h-3.5 w-3.5 shrink-0 text-[#C90012]" />
            <dd className="truncate" title={phone.processor}>
              {phone.processor}
            </dd>
          </div>
        </dl>

        {/* Availability Status */}
        <div className="mt-2 hidden sm:block sm:mt-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${availability.badgeClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${availability.dotClass}`} />
            {availability.label}
          </span>
        </div>

        {/* Price Block + Action Buttons */}
        <div className="mt-auto pt-2 sm:pt-3">
          <div className="flex flex-wrap items-baseline gap-1.5 border-t border-neutral-100 pt-2 sm:gap-2 sm:pt-2.5">
            <span className="text-[16px] font-black tracking-tight text-[#C90012] sm:text-[20px]">
              {formatINR(phone.price)}
            </span>
            {phone.mrp > phone.price && (
              <span className="text-[11px] font-medium text-neutral-400 line-through sm:text-xs">
                {formatINR(phone.mrp)}
              </span>
            )}
          </div>
          <p className="hidden text-[10.5px] font-medium text-neutral-500 sm:block">
            Official MRP/Reference &bull; Store Offer on WhatsApp
          </p>

          <div className="mt-2 flex flex-col gap-1.5 sm:mt-3 sm:grid sm:grid-cols-2 sm:gap-2">
            <Link
              href={`/product/${phone.slug}`}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-neutral-300 bg-white px-2 py-1.5 text-[11px] font-bold text-[#171717] transition-colors hover:border-[#C90012] hover:bg-[#C90012]/5 hover:text-[#C90012] sm:px-2.5 sm:py-2 sm:text-xs"
            >
              <span>View Details</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#16A34A] px-2 py-1.5 text-[11px] font-bold text-white shadow-xs transition-colors hover:bg-[#15803D] sm:gap-1.5 sm:px-2.5 sm:py-2 sm:text-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
