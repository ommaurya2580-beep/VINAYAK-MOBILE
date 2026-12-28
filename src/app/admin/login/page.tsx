"use client";

import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        setError(data.error || "Login failed.");
        return;
      }
      router.push("/admin/mobiles");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-neutral-100 px-4 py-8 sm:px-6">
      <div className="w-full max-w-[420px] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl">
        <div className="bg-gradient-to-r from-[#870000] to-[#C90012] px-5 py-5 text-white sm:px-6 sm:py-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#FFD500]" />
            <h1 className="text-[18px] font-extrabold tracking-tight sm:text-[20px]">
              Vinayak Mobile Admin
            </h1>
          </div>
          <p className="mt-1 text-[12.5px] text-white/85 sm:text-[13px]">
            Restricted staff &amp; store owner catalogue portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-username"
              className="mb-1.5 block text-[13px] font-semibold text-[#171717]"
            >
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="h-11 w-full rounded-lg border border-neutral-300 px-3.5 text-[14px] text-[#171717] focus:border-[#C90012] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-[13px] font-semibold text-[#171717]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter admin password"
                className="h-11 w-full rounded-lg border border-neutral-300 pl-3.5 pr-11 text-[14px] text-[#171717] focus:border-[#C90012] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-[#171717]"
              >
                {showPassword ? (
                  <EyeOff className="h-4.5 w-4.5" />
                ) : (
                  <Eye className="h-4.5 w-4.5" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#C90012] text-[14.5px] font-bold text-white transition-colors hover:bg-[#870000] disabled:opacity-60 cursor-pointer"
          >
            <Lock className="h-4 w-4" />
            <span>{loading ? "Signing in..." : "Sign In to Catalogue Admin"}</span>
          </button>
        </form>
      </div>

      <Link
        href="/"
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-neutral-600 hover:text-[#C90012]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return to Vinayak Mobile Store</span>
      </Link>
    </div>
  );
}
