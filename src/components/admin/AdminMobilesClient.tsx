"use client";

import {
  CheckCircle2,
  Edit3,
  LogOut,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import {
  AvailabilityStatus,
  BRAND_CATALOG_META,
  BRAND_ORDER,
  BrandSlug,
  formatINR,
  getAvailabilityMeta,
  PhoneCategory,
  SmartphoneColour,
  SmartphoneRecord,
  SmartphoneVariant,
} from "@/types/smartphone";

interface AdminMobilesClientProps {
  username: string;
  initialItems: SmartphoneRecord[];
  initialTotal: number;
}

type VariantDraft = Omit<SmartphoneVariant, "id" | "smartphone_id">;

interface FormState {
  id?: string;
  category: PhoneCategory;
  brand_slug: BrandSlug;
  model: string;
  slug: string;
  series: string;
  description: string;
  imagesText: string;
  price: number;
  mrp: number;
  discount: number;
  price_note: string;
  ram: string;
  storage: string;
  colours: SmartphoneColour[];
  display: string;
  processor: string;
  rear_camera: string;
  front_camera: string;
  battery: string;
  battery_mah: number;
  camera_mp: number;
  network: string;
  is_5g: boolean;
  operating_system: string;
  availability: AvailabilityStatus;
  featured: boolean;
  latest_arrival: boolean;
  best_deal: boolean;
  popular_score: number;
  launch_date: string;
  keyFeaturesText: string;
  variants: VariantDraft[];
}

function makeEmptyForm(): FormState {
  return {
    category: "smartphone",
    brand_slug: "samsung",
    model: "",
    slug: "",
    series: "",
    description: "",
    imagesText: "",
    price: 0,
    mrp: 0,
    discount: 0,
    price_note:
      "Official Indian MRP / Launch Price — Confirm Live Store Offer on WhatsApp",
    ram: "8GB",
    storage: "128GB",
    colours: [{ name: "Midnight Black", hex: "#171717" }],
    display: "",
    processor: "",
    rear_camera: "",
    front_camera: "",
    battery: "5000 mAh",
    battery_mah: 5000,
    camera_mp: 50,
    network: "5G, 4G LTE, Wi-Fi 6, Bluetooth 5.3",
    is_5g: true,
    operating_system: "Android 15",
    availability: "CHECK_STORE",
    featured: false,
    latest_arrival: true,
    best_deal: false,
    popular_score: 70,
    launch_date: new Date().toISOString().slice(0, 10),
    keyFeaturesText: "",
    variants: [],
  };
}

function toSlug(brand: string, model: string): string {
  return `${brand} ${model}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function AdminMobilesClient({
  username,
  initialItems,
  initialTotal,
}: AdminMobilesClientProps) {
  const router = useRouter();
  const [items, setItems] = useState<SmartphoneRecord[]>(initialItems);
  const [total, setTotal] = useState(initialTotal);
  const [brandFilter, setBrandFilter] = useState<string>("");
  const [searchQ, setSearchQ] = useState("");
  const [loadingList, setLoadingList] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<FormState>(makeEmptyForm);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function refreshList(nextBrand = brandFilter, nextQ = searchQ) {
    setLoadingList(true);
    try {
      const qs = new URLSearchParams({ limit: "60" });
      if (nextBrand) qs.set("brand", nextBrand);
      if (nextQ.trim()) qs.set("q", nextQ.trim());
      const res = await fetch(`/api/admin/mobiles?${qs.toString()}`);
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = (await res.json()) as {
        success?: boolean;
        items?: SmartphoneRecord[];
        total?: number;
      };
      if (data.success && data.items) {
        setItems(data.items);
        setTotal(data.total ?? data.items.length);
      }
    } finally {
      setLoadingList(false);
    }
  }

  async function openEditModal(id: string) {
    setErrorMsg(null);
    const res = await fetch(`/api/admin/mobiles/${id}`);
    if (!res.ok) return;
    const data = (await res.json()) as { smartphone: SmartphoneRecord };
    const p = data.smartphone;
    setForm({
      id: p.id,
      category: p.category ?? "smartphone",
      brand_slug: p.brand_slug,
      model: p.model,
      slug: p.slug,
      series: p.series,
      description: p.description,
      imagesText: p.images.join("\n"),
      price: p.price,
      mrp: p.mrp,
      discount: p.discount,
      price_note: p.price_note,
      ram: p.ram,
      storage: p.storage,
      colours: p.colours.length > 0 ? p.colours : [{ name: "Black", hex: "#171717" }],
      display: p.display,
      processor: p.processor,
      rear_camera: p.rear_camera,
      front_camera: p.front_camera,
      battery: p.battery,
      battery_mah: p.battery_mah,
      camera_mp: p.camera_mp,
      network: p.network,
      is_5g: p.is_5g,
      operating_system: p.operating_system,
      availability: p.availability,
      featured: p.featured,
      latest_arrival: p.latest_arrival,
      best_deal: p.best_deal,
      popular_score: p.popular_score,
      launch_date: p.launch_date,
      keyFeaturesText: p.key_features.join("\n"),
      variants: (p.variants ?? []).map((v) => ({
        ram: v.ram,
        storage: v.storage,
        colour: v.colour,
        colour_hex: v.colour_hex,
        price: v.price,
        mrp: v.mrp,
        discount: v.discount,
        availability: v.availability,
      })),
    });
    setModalOpen(true);
  }

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as {
        success?: boolean;
        url?: string;
        error?: string;
      };
      if (!res.ok || !data.success || !data.url) {
        setErrorMsg(data.error || "Upload failed");
        return;
      }
      setForm((prev) => ({
        ...prev,
        imagesText: prev.imagesText.trim()
          ? `${prev.imagesText.trim()}\n${data.url}`
          : data.url!,
      }));
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    const brandName = BRAND_CATALOG_META[form.brand_slug].name;
    const payload = {
      category: form.category,
      brand: brandName,
      brand_slug: form.brand_slug,
      model: form.model.trim(),
      slug: form.slug.trim() || toSlug(brandName, form.model),
      series: form.series.trim(),
      description: form.description.trim(),
      images: form.imagesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      price: Number(form.price),
      mrp: Number(form.mrp),
      discount: Number(form.discount),
      price_note: form.price_note.trim(),
      ram: form.ram.trim(),
      storage: form.storage.trim(),
      colours: form.colours.filter((c) => c.name.trim()),
      display: form.display.trim(),
      processor: form.processor.trim(),
      rear_camera: form.rear_camera.trim(),
      front_camera: form.front_camera.trim(),
      battery: form.battery.trim(),
      battery_mah: Number(form.battery_mah),
      camera_mp: Number(form.camera_mp),
      network: form.network.trim(),
      is_5g: form.is_5g,
      operating_system: form.operating_system.trim(),
      availability: form.availability,
      featured: form.featured,
      latest_arrival: form.latest_arrival,
      best_deal: form.best_deal,
      popular_score: Number(form.popular_score),
      launch_date: form.launch_date,
      key_features: form.keyFeaturesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      variants: form.variants,
    };

    try {
      const endpoint = form.id
        ? `/api/admin/mobiles/${form.id}`
        : "/api/admin/mobiles";
      const method = form.id ? "PUT" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Failed to save smartphone.");
        return;
      }
      setModalOpen(false);
      setNotice(
        form.id
          ? `Updated ${brandName} ${form.model}`
          : `Added ${brandName} ${form.model}`
      );
      await refreshList();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: SmartphoneRecord) {
    if (!confirm(`Delete ${item.brand} ${item.model} from catalogue?`)) return;
    const res = await fetch(`/api/admin/mobiles/${item.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setNotice(`Deleted ${item.brand} ${item.model}`);
      await refreshList();
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-[#171717]">
      {/* Admin Top Header */}
      <header className="border-b border-neutral-200 bg-[#870000] text-white">
        <div className="mx-auto flex max-w-[1480px] items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <span className="text-[19px] font-extrabold text-[#FFD500]">
              Vinayak Mobile • Catalogue Admin
            </span>
            <span className="rounded-full bg-white/15 px-3 py-0.5 text-[12px] font-semibold">
              Signed in as {username}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/mobiles"
              className="rounded-lg border border-white/25 px-3.5 py-1.5 text-[13px] font-semibold hover:bg-white/10"
            >
              View Public Catalogue
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFD500] px-3.5 py-1.5 text-[13px] font-bold text-[#171717] hover:bg-[#ffe142] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1480px] px-6 py-8">
        {notice && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13.5px] font-medium text-emerald-800">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              {notice}
            </span>
            <button type="button" onClick={() => setNotice(null)}>
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Controls Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") refreshList(brandFilter, searchQ);
                }}
                placeholder="Search model, series, processor..."
                className="h-10 w-[280px] rounded-lg border border-neutral-300 pl-9 pr-3 text-[13.5px] focus:border-[#C90012] focus:outline-none"
              />
            </div>

            <select
              value={brandFilter}
              onChange={(e) => {
                setBrandFilter(e.target.value);
                refreshList(e.target.value, searchQ);
              }}
              className="h-10 rounded-lg border border-neutral-300 bg-white px-3 text-[13.5px] font-medium"
            >
              <option value="">All Brands ({total})</option>
              {BRAND_ORDER.map((b) => (
                <option key={b} value={b}>
                  {BRAND_CATALOG_META[b].displayName}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => refreshList(brandFilter, searchQ)}
              className="h-10 rounded-lg border border-neutral-300 px-4 text-[13px] font-semibold hover:bg-neutral-50 cursor-pointer"
            >
              {loadingList ? "Refreshing..." : "Filter"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setForm(makeEmptyForm());
              setModalOpen(true);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#C90012] px-5 text-[13.5px] font-bold text-white shadow-sm hover:bg-[#870000] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Smartphone</span>
          </button>
        </div>

        {/* Catalogue Table */}
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full min-w-[780px] text-left text-[13.5px]">
            <thead className="border-b border-neutral-200 bg-neutral-50 text-[12px] font-bold uppercase tracking-wider text-neutral-600">
              <tr>
                <th className="px-4 py-3.5">Smartphone</th>
                <th className="px-4 py-3.5">Specs</th>
                <th className="px-4 py-3.5">Price / MRP</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Flags</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {items.map((item) => {
                const avail = getAvailabilityMeta(item.availability);
                return (
                  <tr key={item.id} className="hover:bg-neutral-50/70">
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#171717]">
                        {item.brand} {item.model}
                      </div>
                      <div className="text-[12px] text-neutral-500">
                        {item.series} • /{item.slug}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12.5px] text-neutral-700">
                      {item.ram} / {item.storage} • {item.processor}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-bold text-[#C90012]">
                        {formatINR(item.price)}
                      </span>
                      {item.mrp > item.price && (
                        <span className="ml-2 text-[12px] text-neutral-400 line-through">
                          {formatINR(item.mrp)}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${avail.badgeClass}`}
                      >
                        {avail.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {item.featured && (
                          <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                            Featured
                          </span>
                        )}
                        {item.latest_arrival && (
                          <span className="rounded bg-red-100 px-2 py-0.5 text-[11px] font-bold text-[#C90012]">
                            Latest
                          </span>
                        )}
                        {item.best_deal && (
                          <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                            Best Deal
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(item.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-neutral-300 px-2.5 py-1 text-[12px] font-semibold hover:bg-neutral-100 cursor-pointer"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1 text-[12px] font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {items.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-neutral-500"
                  >
                    No smartphones found matching your filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">
          <div className="max-h-[90vh] w-full max-w-[860px] overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
              <h2 className="text-[18px] font-extrabold">
                {form.id ? "Edit Smartphone" : "Add New Smartphone"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6 text-[13.5px]">
              {errorMsg && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 font-medium text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="mb-1 block font-semibold">Phone Type</label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        category: e.target.value as PhoneCategory,
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  >
                    <option value="smartphone">Smartphone</option>
                    <option value="keypad">Keypad Phone</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Brand</label>
                  <select
                    value={form.brand_slug}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        brand_slug: e.target.value as BrandSlug,
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  >
                    {BRAND_ORDER.map((b) => (
                      <option key={b} value={b}>
                        {BRAND_CATALOG_META[b].name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Model Name *</label>
                  <input
                    required
                    value={form.model}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        model: e.target.value,
                        slug: p.id
                          ? p.slug
                          : toSlug(
                              BRAND_CATALOG_META[p.brand_slug].name,
                              e.target.value
                            ),
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Series *</label>
                  <input
                    required
                    value={form.series}
                    onChange={(e) => setForm((p) => ({ ...p, series: e.target.value }))}
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="mb-1 block font-semibold">Selling Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, price: Number(e.target.value) }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">MRP (₹) *</label>
                  <input
                    type="number"
                    required
                    value={form.mrp}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, mrp: Number(e.target.value) }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">RAM *</label>
                  <input
                    required
                    value={form.ram}
                    onChange={(e) => setForm((p) => ({ ...p, ram: e.target.value }))}
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Storage *</label>
                  <input
                    required
                    value={form.storage}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, storage: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="mb-1 block font-semibold">Display *</label>
                  <input
                    required
                    value={form.display}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, display: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Processor *</label>
                  <input
                    required
                    value={form.processor}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, processor: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Battery *</label>
                  <input
                    required
                    value={form.battery}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, battery: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="mb-1 block font-semibold">Rear Camera *</label>
                  <input
                    required
                    value={form.rear_camera}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, rear_camera: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Front Camera *</label>
                  <input
                    required
                    value={form.front_camera}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, front_camera: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">OS *</label>
                  <input
                    required
                    value={form.operating_system}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, operating_system: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  />
                </div>
              </div>

              {/* Image Upload & URLs */}
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <label className="font-semibold">
                    Product Image URLs (one per line)
                  </label>
                  <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#171717] px-3 py-1.5 text-[12px] font-semibold text-white cursor-pointer hover:bg-neutral-800">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploading ? "Uploading..." : "Upload Image"}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <textarea
                  rows={3}
                  value={form.imagesText}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, imagesText: e.target.value }))
                  }
                  placeholder="/images/phones/samsung-galaxy-s25-ultra.webp"
                  className="w-full rounded-lg border border-neutral-300 bg-white p-2.5 text-[12.5px]"
                />
              </div>

              {/* Colours */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="font-semibold">Colour Variants</label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        colours: [
                          ...p.colours,
                          { name: "Silver", hex: "#CBD5E1" },
                        ],
                      }))
                    }
                    className="text-[12px] font-bold text-[#C90012] cursor-pointer"
                  >
                    + Add Colour
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {form.colours.map((c, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 rounded-lg border border-neutral-300 px-2 py-1"
                    >
                      <input
                        type="color"
                        value={c.hex}
                        onChange={(e) => {
                          const next = [...form.colours];
                          next[idx] = { ...next[idx], hex: e.target.value };
                          setForm((p) => ({ ...p, colours: next }));
                        }}
                        className="h-6 w-6 cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        value={c.name}
                        onChange={(e) => {
                          const next = [...form.colours];
                          next[idx] = { ...next[idx], name: e.target.value };
                          setForm((p) => ({ ...p, colours: next }));
                        }}
                        className="w-28 text-[12px] focus:outline-none"
                      />
                      {form.colours.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setForm((p) => ({
                              ...p,
                              colours: p.colours.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-neutral-400 hover:text-red-600"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* RAM/Storage/Price Variants */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="font-semibold">
                    RAM / Storage / Price Variants
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        variants: [
                          ...p.variants,
                          {
                            ram: p.ram,
                            storage: p.storage,
                            colour: p.colours[0]?.name || "Black",
                            colour_hex: p.colours[0]?.hex || "#171717",
                            price: p.price,
                            mrp: p.mrp,
                            discount: p.discount,
                            availability: p.availability,
                          },
                        ],
                      }))
                    }
                    className="text-[12px] font-bold text-[#C90012] cursor-pointer"
                  >
                    + Add Variant
                  </button>
                </div>
                <div className="space-y-2">
                  {form.variants.map((v, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-6 items-center gap-2 rounded-lg border border-neutral-200 p-2"
                    >
                      <input
                        value={v.ram}
                        placeholder="RAM"
                        onChange={(e) => {
                          const next = [...form.variants];
                          next[idx] = { ...next[idx], ram: e.target.value };
                          setForm((p) => ({ ...p, variants: next }));
                        }}
                        className="h-8 rounded border border-neutral-300 px-2 text-[12px]"
                      />
                      <input
                        value={v.storage}
                        placeholder="Storage"
                        onChange={(e) => {
                          const next = [...form.variants];
                          next[idx] = { ...next[idx], storage: e.target.value };
                          setForm((p) => ({ ...p, variants: next }));
                        }}
                        className="h-8 rounded border border-neutral-300 px-2 text-[12px]"
                      />
                      <input
                        value={v.colour}
                        placeholder="Colour"
                        onChange={(e) => {
                          const next = [...form.variants];
                          next[idx] = { ...next[idx], colour: e.target.value };
                          setForm((p) => ({ ...p, variants: next }));
                        }}
                        className="h-8 rounded border border-neutral-300 px-2 text-[12px]"
                      />
                      <input
                        type="number"
                        value={v.price}
                        placeholder="Price"
                        onChange={(e) => {
                          const next = [...form.variants];
                          next[idx] = { ...next[idx], price: Number(e.target.value) };
                          setForm((p) => ({ ...p, variants: next }));
                        }}
                        className="h-8 rounded border border-neutral-300 px-2 text-[12px]"
                      />
                      <input
                        type="number"
                        value={v.mrp}
                        placeholder="MRP"
                        onChange={(e) => {
                          const next = [...form.variants];
                          next[idx] = { ...next[idx], mrp: Number(e.target.value) };
                          setForm((p) => ({ ...p, variants: next }));
                        }}
                        className="h-8 rounded border border-neutral-300 px-2 text-[12px]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((p) => ({
                            ...p,
                            variants: p.variants.filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-[12px] font-semibold text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability & Merchandising Flags */}
              <div className="grid grid-cols-4 items-center gap-4">
                <div>
                  <label className="mb-1 block font-semibold">Availability</label>
                  <select
                    value={form.availability}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        availability: e.target.value as AvailabilityStatus,
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-neutral-300 px-3"
                  >
                    <option value="CHECK_STORE">Check Store Availability</option>
                    <option value="IN_STOCK">In Stock at Store</option>
                    <option value="ON_ORDER">Available on Order</option>
                    <option value="OUT_OF_STOCK">Out of Stock</option>
                  </select>
                </div>

                <label className="mt-5 flex items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, featured: e.target.checked }))
                    }
                  />
                  Featured
                </label>

                <label className="mt-5 flex items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    checked={form.latest_arrival}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        latest_arrival: e.target.checked,
                      }))
                    }
                  />
                  Latest Arrival
                </label>

                <label className="mt-5 flex items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    checked={form.best_deal}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, best_deal: e.target.checked }))
                    }
                  />
                  Best Deal
                </label>
              </div>

              <div>
                <label className="mb-1 block font-semibold">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                  className="w-full rounded-lg border border-neutral-300 p-2.5"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-neutral-200 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-10 rounded-lg border border-neutral-300 px-5 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-10 rounded-lg bg-[#C90012] px-6 font-bold text-white hover:bg-[#870000] disabled:opacity-60 cursor-pointer"
                >
                  {saving ? "Saving..." : form.id ? "Update Smartphone" : "Create Smartphone"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
