"use client";

import {
  BadgeCheck,
  BatteryCharging,
  Calendar,
  Camera,
  CheckCircle2,
  Cpu,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  ShieldCheck,
  Smartphone,
  Wifi,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { buildSmartphoneWhatsAppUrl } from "@/lib/whatsapp";
import {
  SmartphoneRecord,
  formatINR,
  getAvailabilityMeta,
} from "@/types/smartphone";

interface ProductDetailClientProps {
  phone: SmartphoneRecord;
}

export function ProductDetailClient({ phone }: ProductDetailClientProps) {
  const images = phone.images ?? [];
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const uniqueRamStorageOptions = useMemo(() => {
    const vars = phone.variants ?? [];
    if (vars.length === 0) {
      return [
        {
          id: "default",
          ram: phone.ram,
          storage: phone.storage,
          price: phone.price,
          mrp: phone.mrp,
          discount: phone.discount,
          availability: phone.availability,
        },
      ];
    }
    const seen = new Set<string>();
    const list: {
      id: string;
      ram: string;
      storage: string;
      price: number;
      mrp: number;
      discount: number;
      availability: SmartphoneRecord["availability"];
    }[] = [];
    for (const v of vars) {
      const key = `${v.ram}|${v.storage}`;
      if (!seen.has(key)) {
        seen.add(key);
        list.push({
          id: v.id,
          ram: v.ram,
          storage: v.storage,
          price: v.price,
          mrp: v.mrp,
          discount: v.discount,
          availability: v.availability,
        });
      }
    }
    return list;
  }, [phone]);

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const activeVariant =
    uniqueRamStorageOptions[selectedVariantIdx] ?? uniqueRamStorageOptions[0];

  const colours =
    phone.colours && phone.colours.length > 0
      ? phone.colours
      : [{ name: "Standard", hex: "#171717" }];
  const [selectedColourIdx, setSelectedColourIdx] = useState(0);
  const activeColour = colours[selectedColourIdx] ?? colours[0];

  const availability = getAvailabilityMeta(
    activeVariant?.availability ?? phone.availability
  );
  const fullName = phone.model.toLowerCase().startsWith(phone.brand.toLowerCase())
    ? phone.model
    : `${phone.brand} ${phone.model}`;

  const whatsappUrl = buildSmartphoneWhatsAppUrl({
    brand: phone.brand,
    model: phone.model,
    ram: activeVariant.ram,
    storage: activeVariant.storage,
    colour: activeColour?.name,
  });

  const activeImage = images[selectedImageIdx] ?? images[0] ?? null;

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-neutral-500 sm:mb-5 sm:gap-2 sm:text-xs"
      >
        <Link href="/" className="hover:text-[#C90012]">
          Home
        </Link>
        <span>/</span>
        <Link href="/mobiles" className="hover:text-[#C90012]">
          Smartphones
        </Link>
        <span>/</span>
        <Link
          href={`/mobiles/${phone.brand_slug}`}
          className="hover:text-[#C90012]"
        >
          {phone.brand}
        </Link>
        <span>/</span>
        <span className="font-bold text-[#171717]">{fullName}</span>
      </nav>

      {/* Main Product Split Layout */}
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:gap-8 sm:rounded-3xl sm:p-6 lg:grid-cols-12 lg:p-8">
        {/* Left: Product Image Gallery */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[68px]">
            <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-b from-neutral-50 to-white p-4 sm:h-[380px] sm:p-6 lg:h-[430px]">
              {activeVariant.discount > 0 && (
                <span className="absolute left-4 top-4 rounded-lg bg-[#FFD500] px-3 py-1 text-xs font-extrabold text-[#171717] shadow-sm">
                  {activeVariant.discount}% OFF MRP
                </span>
              )}
              {phone.is_5g && (
                <span className="absolute right-4 top-4 rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-xs font-extrabold text-[#171717] shadow-xs">
                  5G READY
                </span>
              )}

              {activeImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeImage}
                  alt={`${fullName} - ${activeColour.name}`}
                  className="h-full max-h-[240px] w-auto max-w-full object-contain sm:max-h-[330px] lg:max-h-[370px]"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#C90012]/10 text-[#C90012]">
                    <Smartphone className="h-8 w-8" />
                  </div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#C90012]">
                    Vinayak Mobile Showcase
                  </p>
                  <p className="mt-1 text-base font-bold text-[#171717]">
                    {fullName}
                  </p>
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex items-center gap-3">
                {images.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border-2 bg-white p-1.5 transition-all ${
                      idx === selectedImageIdx
                        ? "border-[#C90012] shadow-sm"
                        : "border-neutral-200 opacity-75 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgUrl}
                      alt={`${fullName} view ${idx + 1}`}
                      className="h-full w-auto object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Pricing, Variants, CTA & Highlights */}
        <div className="flex flex-col lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/mobiles/${phone.brand_slug}`}
              className="rounded-md bg-[#C90012]/10 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C90012] hover:bg-[#C90012]/20"
            >
              {phone.brand}
            </Link>
            <span className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-bold text-neutral-600">
              {phone.series}
            </span>
            {phone.latest_arrival && (
              <span className="rounded-md bg-[#FFD500] px-2.5 py-1 text-xs font-extrabold text-[#171717]">
                Latest Arrival
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-black tracking-tight text-[#171717] sm:text-3xl">
            {fullName} ({activeVariant.ram}, {activeVariant.storage})
          </h1>

          {/* Price & Store Availability Row */}
          <div className="mt-4 rounded-2xl border border-neutral-200/80 bg-neutral-50/80 p-4">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-black tracking-tight text-[#C90012]">
                {formatINR(activeVariant.price)}
              </span>
              {activeVariant.mrp > activeVariant.price && (
                <>
                  <span className="text-base font-semibold text-neutral-400 line-through">
                    {formatINR(activeVariant.mrp)}
                  </span>
                  <span className="rounded-md bg-[#FFD500] px-2.5 py-0.5 text-xs font-extrabold text-[#171717]">
                    Save {formatINR(activeVariant.mrp - activeVariant.price)} (
                    {activeVariant.discount}%)
                  </span>
                </>
              )}
            </div>
            <p className="mt-1.5 text-xs font-medium text-neutral-600">
              {phone.price_note ||
                "Official Indian MRP / Launch Price — Confirm Live Store Offer on WhatsApp"}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${availability.badgeClass}`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${availability.dotClass}`}
                />
                {availability.label}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600">
                <MapPin className="h-3.5 w-3.5 text-[#C90012]" />
                Available for Store Pickup at Rampur, Jaunpur
              </span>
            </div>
          </div>

          {/* RAM & Storage Selector */}
          <div className="mt-6">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-neutral-500">
              Select RAM &amp; Storage Variant
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {uniqueRamStorageOptions.map((opt, idx) => {
                const selected = idx === selectedVariantIdx;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`rounded-xl border-2 px-4 py-2.5 text-left transition-all ${
                      selected
                        ? "border-[#C90012] bg-[#C90012]/6 shadow-xs"
                        : "border-neutral-200 bg-white hover:border-neutral-300"
                    }`}
                  >
                    <div className="text-xs font-extrabold text-[#171717]">
                      {opt.ram} RAM + {opt.storage}
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-[#C90012]">
                      {formatINR(opt.price)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colour Selector */}
          <div className="mt-6">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-neutral-500">
              Available Colours:{" "}
              <span className="text-[#171717]">{activeColour.name}</span>
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {colours.map((col, idx) => {
                const selected = idx === selectedColourIdx;
                return (
                  <button
                    key={col.name}
                    type="button"
                    onClick={() => setSelectedColourIdx(idx)}
                    className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition-all ${
                      selected
                        ? "border-[#C90012] bg-[#C90012]/5 text-[#171717]"
                        : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300"
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-neutral-300"
                      style={{ backgroundColor: col.hex }}
                    />
                    <span>{col.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-xs font-extrabold text-white shadow-md transition-colors hover:bg-[#15803D] sm:flex-1 sm:min-w-[230px] sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <MessageCircle className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              <span>Enquire on WhatsApp for Best Offer</span>
            </a>

            <a
              href="tel:+919616931943"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#C90012] bg-white px-5 py-3 text-xs font-extrabold text-[#C90012] transition-colors hover:bg-[#C90012] hover:text-white sm:w-auto sm:py-3.5 sm:text-sm"
            >
              <Phone className="h-4 w-4" />
              <span>Call Store: +91 9616931943</span>
            </a>
          </div>

          {/* Store Assurance Grid */}
          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-neutral-200 pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 rounded-xl bg-neutral-50 p-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#C90012]" />
              <div>
                <div className="text-xs font-extrabold text-[#171717]">
                  100% Genuine Unit
                </div>
                <div className="text-[11px] text-neutral-500">
                  Sealed Box + Brand Warranty
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl bg-neutral-50 p-3">
              <BadgeCheck className="h-5 w-5 shrink-0 text-[#C90012]" />
              <div>
                <div className="text-xs font-extrabold text-[#171717]">
                  Easy EMI &amp; Exchange
                </div>
                <div className="text-[11px] text-neutral-500">
                  Bajaj Finserv &amp; Store Trade-In
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl bg-neutral-50 p-3">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C90012]" />
              <div>
                <div className="text-xs font-extrabold text-[#171717]">
                  After-Sales Care
                </div>
                <div className="text-[11px] text-neutral-500">
                  Trusted in Rampur Since 2018
                </div>
              </div>
            </div>
          </div>

          {/* Key Features & Overview */}
          <div className="mt-6 space-y-4">
            {phone.key_features && phone.key_features.length > 0 && (
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#171717]">
                  Key Highlights
                </h2>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm text-neutral-700 sm:grid-cols-2">
                  {phone.key_features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C90012]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="text-sm leading-relaxed text-neutral-600">
              {phone.description}
            </p>
          </div>
        </div>
      </div>

      {/* Complete Technical Specifications Table */}
      <section className="mt-8 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm lg:p-8">
        <div className="flex items-center gap-3 border-b border-neutral-100 pb-4">
          <span className="h-6 w-1.5 rounded-full bg-[#C90012]" />
          <h2 className="text-xl font-extrabold text-[#171717]">
            Complete Technical Specifications
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
          <SpecRow
            icon={<Smartphone className="h-4 w-4 text-[#C90012]" />}
            label="Brand & Model"
            value={fullName}
          />
          <SpecRow
            icon={<Cpu className="h-4 w-4 text-[#C90012]" />}
            label="Processor"
            value={phone.processor}
          />
          <SpecRow
            icon={<MonitorSmartphone className="h-4 w-4 text-[#C90012]" />}
            label="Display"
            value={phone.display}
          />
          <SpecRow
            icon={<Camera className="h-4 w-4 text-[#C90012]" />}
            label="Rear Camera"
            value={phone.rear_camera}
          />
          <SpecRow
            icon={<Camera className="h-4 w-4 text-[#C90012]" />}
            label="Front Camera"
            value={phone.front_camera}
          />
          <SpecRow
            icon={<BatteryCharging className="h-4 w-4 text-[#C90012]" />}
            label="Battery & Charging"
            value={phone.battery}
          />
          <SpecRow
            icon={<Wifi className="h-4 w-4 text-[#C90012]" />}
            label="Network & Connectivity"
            value={phone.network}
          />
          <SpecRow
            icon={<BadgeCheck className="h-4 w-4 text-[#C90012]" />}
            label="Operating System"
            value={phone.operating_system}
          />
          <SpecRow
            icon={<CheckCircle2 className="h-4 w-4 text-[#C90012]" />}
            label="RAM & Storage Options"
            value={uniqueRamStorageOptions
              .map((v) => `${v.ram}/${v.storage}`)
              .join(", ")}
          />
          <SpecRow
            icon={<Calendar className="h-4 w-4 text-[#C90012]" />}
            label="Launch Date"
            value={phone.launch_date}
          />
        </div>
      </section>
    </div>
  );
}

function SpecRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-neutral-100 py-3 text-sm">
      <div className="flex shrink-0 items-center gap-2 font-bold text-neutral-600">
        {icon}
        <span>{label}</span>
      </div>
      <div className="text-right font-semibold text-[#171717]">{value}</div>
    </div>
  );
}
