"use client";

import { useState } from "react";

export function DownloadExcelButton({
  from,
  to,
  venue,
}: {
  from: string;
  to: string;
  venue: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDownload() {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({ from, to });
      if (venue !== "all") params.set("venue", venue);
      const res = await fetch(`/api/reservations/export?${params}`);

      if (!res.ok) {
        const text = await res.text();
        setError(text || "Could not export Excel.");
        return;
      }

      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const match = disposition.match(/filename="([^"]+)"/);
      const filename = match?.[1] ?? "hopcity-guests.xlsx";

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setError("Failed to export Excel.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleDownload}
        disabled={loading}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-hop-green/40 bg-hop-green/15 px-3 py-3 text-sm font-bold text-hop-green-light shadow-[0_0_24px_rgba(116,194,116,0.18)] transition hover:bg-hop-green/25 active:scale-[0.98] disabled:opacity-60"
      >
        <ExcelIcon />
        {loading ? "Preparing…" : "Export Excel"}
      </button>
      {error && <p className="mt-1 text-center text-xs text-red-400">{error}</p>}
    </div>
  );
}

function ExcelIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm1 7V3.5L19.5 9H15zM8.2 17l2.1-3.2L8.4 11h1.7l1.2 2.1L12.6 11H14l-2 3 2.1 3h-1.7l-1.3-2.2L9.9 17H8.2z" />
    </svg>
  );
}
