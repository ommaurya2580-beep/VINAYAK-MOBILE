import type { Metadata } from "next";
import {
  BatteryCharging,
  CheckCircle2,
  Droplets,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  Plug,
  Settings,
  Volume2,
  Wrench,
} from "lucide-react";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";

export const metadata: Metadata = {
  title: "Mobile Repairing Services | Display, Battery & Port Repair | Vinayak Mobile",
  description:
    "Trusted multi-brand mobile repairing at Vinayak Mobile, Rampur (Jaunpur): Display replacement, original battery change, charging port, speaker, software & water damage repair.",
  alternates: { canonical: "/repairing" },
};

const REPAIR_SERVICES = [
  {
    title: "Mobile Display Replacement",
    description:
      "Cracked glass, dead touch, green line or black screen replacement with quality-tested LCD, OLED & AMOLED assemblies.",
    turnaround: "Same-Day Service (Most Models)",
    icon: MonitorSmartphone,
    highlights: ["Original-grade & OEM options", "Frame & seal alignment", "Touch & brightness tested"],
  },
  {
    title: "Battery Replacement",
    description:
      "Fix fast draining, swollen battery, sudden shutdowns or slow backup with genuine high-capacity replacement batteries.",
    turnaround: "45–90 Minutes",
    icon: BatteryCharging,
    highlights: ["iPhone & Android batteries", "Health & backup checked", "Safe adhesive sealing"],
  },
  {
    title: "Charging Port Repair",
    description:
      "Loose USB Type-C / Lightning jack, moisture alert or not fast-charging repaired cleanly with board-level precision.",
    turnaround: "Same-Day Repair",
    icon: Plug,
    highlights: ["Sub-board & CC flex replacement", "Fast charge verified", "Data pin integrity tested"],
  },
  {
    title: "Speaker & Mic Repair",
    description:
      "Low earpiece volume, crackling loudspeaker or muffled call microphone cleaned and replaced for crystal-clear calling.",
    turnaround: "1–2 Hours",
    icon: Volume2,
    highlights: ["Earpiece & ringer module", "Ultrasonic mesh cleaning", "Voice clarity check"],
  },
  {
    title: "Software Problems",
    description:
      "Bootloop recovery, OS updates, hanging/storage cleanup, FRP/unlock help (with owner proof) & data backup assistance.",
    turnaround: "1–3 Hours",
    icon: Settings,
    highlights: ["Official firmware flashing", "Virus/adware removal", "Safe data migration"],
  },
  {
    title: "Water Damage Repair",
    description:
      "Emergency liquid-spill ultrasonic motherboard cleaning, short-circuit diagnosis & IC-level component restoration.",
    turnaround: "Inspection Same Day",
    icon: Droplets,
    highlights: ["Do not charge if wet — visit quickly", "Isopropyl & ultrasonic bath", "Track & connector check"],
  },
  {
    title: "Other Mobile Repair Services",
    description:
      "Back glass panel replacement, camera lens/sensor fix, power/volume flex buttons, SIM tray & keypad phone repairs.",
    turnaround: "Custom Assessment",
    icon: Wrench,
    highlights: ["Camera glass & OIS module", "Back panel & hinge care", "All brands supported"],
  },
];

export default function RepairingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <TopBar />
      <MainHeader />
      <NavigationBar />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-[#870000] via-[#C90012] to-[#9E000E] px-4 py-7 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-[#FFD000] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]">
              Expert Multi-Brand Technicians Since 2018
            </span>
            <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              Mobile Repairing Center — Vinayak Mobile
            </h1>
            <p className="mt-1 max-w-2xl text-xs text-white/90 sm:text-sm">
              Transparent inspection before repair, reliable quality spare parts, and fast turnaround at our Rampur, Jaunpur store.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`https://wa.me/919616931943?text=${encodeURIComponent(
                "Hello Vinayak Mobile, I want a repair quote/estimate for my phone."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book Repair on WhatsApp</span>
            </a>
            <a
              href="tel:+919616931943"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD000] px-5 py-2.5 text-xs font-extrabold text-[#171717] shadow-md hover:bg-[#ffe142]"
            >
              <Phone className="h-4 w-4" />
              <span>Call Technician Desk</span>
            </a>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-3 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REPAIR_SERVICES.map((svc) => {
            const Icon = svc.icon;
            const waUrl = `https://wa.me/919616931943?text=${encodeURIComponent(
              `Hello Vinayak Mobile,\n\nI need help with: ${svc.title}\n\nPlease share estimated repair cost and time for my phone model.`
            )}`;

            return (
              <article
                key={svc.title}
                className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs transition-all hover:border-[#C90012]/40 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-[#C90012]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 border border-amber-200">
                    {svc.turnaround}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-extrabold text-[#171717]">
                  {svc.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                  {svc.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs font-medium text-neutral-700">
                  {svc.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2.5 text-xs font-extrabold text-white hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Quote</span>
                  </a>
                  <a
                    href="tel:+919616931943"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-xs font-extrabold text-[#171717] hover:border-[#C90012] hover:text-[#C90012]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C90012]" />
                    <span>Call Now</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <StoreFooter />
    </div>
  );
}
