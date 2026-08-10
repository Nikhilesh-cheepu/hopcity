"use client";

import { FormEvent, useState } from "react";
import { normalizeIndianMobile } from "@/lib/mobile";

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "min-h-12 w-full rounded-xl border border-hop-green/30 bg-white/5 px-4 py-3 text-base text-hop-white placeholder:text-hop-white/35 outline-none transition focus:border-hop-green focus:ring-2 focus:ring-hop-green/20 disabled:opacity-60";

export function WaitlistForm() {
  const [name, setName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function handleMobileBlur() {
    const normalized = normalizeIndianMobile(mobileNo);
    if (normalized) setMobileNo(normalized);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, mobileNo }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong.");
        return;
      }

      setStatus("success");
      setMessage(data.message ?? "You’re on the list 🍺");
      setName("");
      setMobileNo("");
    } catch {
      setStatus("error");
      setMessage("Could not connect. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="w-full rounded-2xl border border-[#74c274]/35 bg-[#74c274]/10 px-5 py-6 text-center"
      >
        <p className="text-lg font-semibold text-[#85d985]">You’re on the list 🍺</p>
        <p className="mt-2 text-sm text-hop-white/55">
          Follow Hopcity and stay connected.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3">
        <div>
          <label htmlFor="entry-name" className="sr-only">
            Name
          </label>
          <input
            id="entry-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            required
            maxLength={80}
            disabled={status === "loading"}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="entry-mobile" className="sr-only">
            Mobile Number
          </label>
          <input
            id="entry-mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={mobileNo}
            onChange={(e) => setMobileNo(e.target.value)}
            onBlur={handleMobileBlur}
            onPaste={(e) => {
              const pasted = e.clipboardData.getData("text");
              const normalized = normalizeIndianMobile(pasted);
              if (normalized) {
                e.preventDefault();
                setMobileNo(normalized);
              }
            }}
            placeholder="Mobile Number"
            required
            disabled={status === "loading"}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="hop-btn-primary min-h-13 w-full rounded-xl px-6 py-3.5 text-sm uppercase tracking-[0.12em] transition active:scale-[0.98] sm:text-base"
        >
          {status === "loading" ? "Joining…" : "Join the First Entry List"}
        </button>
      </form>

      {message && status === "error" && (
        <p role="status" className="mt-3 text-center text-sm text-red-400">
          {message}
        </p>
      )}
    </div>
  );
}
