"use client";

import { useState } from "react";
import {
  ALL_TIME_FROM_DATE,
  daysAgoDateString,
  todayDateString,
  yesterdayDateString,
} from "@/lib/datetime-ui";
import { formatDateRangeLabel, type ReservationRecord } from "@/lib/reservations";
import {
  buildStaffReportMessage,
  whatsAppShareUrl,
  type ReportStats,
} from "@/lib/whatsapp";
import { DateField, QuickChip } from "./DateField";

export function SendReportButton() {
  const today = todayDateString();
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const yesterday = yesterdayDateString();
  const last7 = daysAgoDateString(6);

  function setRange(nextFrom: string, nextTo: string) {
    setFrom(nextFrom);
    setTo(nextTo);
  }

  function handleFromChange(value: string) {
    setFrom(value);
    if (value > to) setTo(value);
  }

  function handleToChange(value: string) {
    setTo(value);
    if (value < from) setFrom(value);
  }

  async function handleSend() {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({ from, to });
      const [resRes, statsRes] = await Promise.all([
        fetch(`/api/reservations?${params}`),
        fetch(`/api/reservations/stats?${params}`),
      ]);

      const resData = await resRes.json();
      const statsData = await statsRes.json();

      if (!resRes.ok || !statsRes.ok) {
        setError(resData.error ?? statsData.error ?? "Could not load report data.");
        return;
      }

      const message = buildStaffReportMessage({
        from,
        to,
        stats: statsData as ReportStats,
        reservations: (resData.reservations ?? []) as ReservationRecord[],
      });

      window.location.href = whatsAppShareUrl(message);
    } catch {
      setError("Failed to build report.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-[#25D366]/25 bg-[#25D366]/5 px-3 py-3">
      <div>
        <p className="mb-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-[#25D366]/80">
          WhatsApp Report
        </p>
        <p className="mb-2 text-[0.65rem] text-hop-white/40">
          Default: today · pick a range then open WhatsApp
        </p>
        <div className="mb-2 flex flex-wrap gap-2">
          <QuickChip
            active={from === today && to === today}
            onClick={() => setRange(today, today)}
          >
            Today
          </QuickChip>
          <QuickChip
            active={from === yesterday && to === yesterday}
            onClick={() => setRange(yesterday, yesterday)}
          >
            Yesterday
          </QuickChip>
          <QuickChip
            active={from === last7 && to === today}
            onClick={() => setRange(last7, today)}
          >
            Past 7 days
          </QuickChip>
          <QuickChip
            active={from === ALL_TIME_FROM_DATE && to === today}
            onClick={() => setRange(ALL_TIME_FROM_DATE, today)}
          >
            All time
          </QuickChip>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <DateField
            label="From"
            value={from}
            max={to}
            onChange={handleFromChange}
            quickPicks={[]}
          />
          <DateField
            label="To"
            value={to}
            min={from}
            onChange={handleToChange}
            quickPicks={[]}
          />
        </div>
        <p className="mt-2 text-[0.65rem] text-hop-white/35">
          Sending: {formatDateRangeLabel(from, to)}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSend}
        disabled={loading}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/15 px-4 py-3 text-sm font-bold text-[#25D366] shadow-[0_0_24px_rgba(37,211,102,0.18)] transition hover:bg-[#25D366]/25 active:scale-[0.98] disabled:opacity-60"
      >
        <WhatsAppIcon />
        {loading ? "Preparing Report…" : "Open Report in WhatsApp"}
      </button>
      {error && <p className="text-center text-xs text-red-400">{error}</p>}
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
