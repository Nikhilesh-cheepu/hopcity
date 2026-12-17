"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import { VENUES } from "@/data/venues";
import {
  ALL_TIME_FROM_DATE,
  daysAgoDateString,
  monthStartDateString,
  todayDateString,
  yesterdayDateString,
} from "@/lib/datetime-ui";
import {
  GUEST_LIST_PASSWORD,
  isGuestListUnlocked,
  subscribeGuestAccess,
  unlockGuestList,
} from "@/lib/guest-access";
import { ClearDataButton } from "./ClearDataButton";
import { DateRangeFields } from "./DateField";
import { DownloadExcelButton } from "./DownloadExcelButton";
import { GlassCard } from "./GlassCard";
import { GuestList } from "./GuestList";
import { SendReportButton } from "./SendReportButton";

type Period = "all" | "today" | "yesterday" | "week" | "month" | "custom";

const PERIODS: { id: Period; label: string }[] = [
  { id: "all", label: "All time" },
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "week", label: "Past 7 days" },
  { id: "month", label: "This month" },
  { id: "custom", label: "Custom dates" },
];

const selectClass =
  "min-h-12 w-full rounded-xl border border-hop-green/20 bg-black/50 px-3 py-3 text-base text-hop-white outline-none transition focus:border-hop-green/60 [color-scheme:dark]";

const inputClass =
  "min-h-12 w-full rounded-xl border border-hop-green/20 bg-black/50 px-4 py-3 text-base text-hop-white placeholder:text-hop-white/30 shadow-[inset_0_2px_8px_rgba(0,0,0,0.4)] outline-none transition focus:border-hop-green/60";

function rangeForPeriod(period: Exclude<Period, "custom">): { from: string; to: string } {
  const today = todayDateString();
  switch (period) {
    case "today":
      return { from: today, to: today };
    case "yesterday": {
      const y = yesterdayDateString();
      return { from: y, to: y };
    }
    case "week":
      return { from: daysAgoDateString(6), to: today };
    case "month":
      return { from: monthStartDateString(today), to: today };
    case "all":
    default:
      return { from: ALL_TIME_FROM_DATE, to: today };
  }
}

export function GuestsTab() {
  const unlocked = useSyncExternalStore(
    subscribeGuestAccess,
    isGuestListUnlocked,
    () => false,
  );

  return unlocked ? <GuestsContent /> : <GuestsGate />;
}

function GuestsGate() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (password === GUEST_LIST_PASSWORD) {
      unlockGuestList();
      return;
    }
    setError("Incorrect password.");
  }

  return (
    <GlassCard glow>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="guestListPassword"
            className="mb-1.5 block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#74c274]"
          >
            Guest List Password
          </label>
          <input
            id="guestListPassword"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="Enter password to view guests"
            required
            autoComplete="off"
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          className="hop-btn-primary min-h-12 w-full rounded-xl py-3 text-base font-bold transition active:scale-[0.98]"
        >
          View Guests
        </button>
        {error && <p className="text-center text-sm text-red-400">{error}</p>}
      </form>
    </GlassCard>
  );
}

function GuestsContent() {
  const [period, setPeriod] = useState<Period>("all");
  const [venue, setVenue] = useState("all");
  const [custom, setCustom] = useState(() => {
    const today = todayDateString();
    return { from: today, to: today };
  });
  const [refreshKey, setRefreshKey] = useState(0);

  const { from, to } = period === "custom" ? custom : rangeForPeriod(period);

  function handleCustomFrom(value: string) {
    setCustom((c) => ({ from: value, to: value > c.to ? value : c.to }));
  }

  function handleCustomTo(value: string) {
    setCustom((c) => ({ from: value < c.from ? value : c.from, to: value }));
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="guestPeriod"
            className="mb-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-hop-white/40"
          >
            Period
          </label>
          <select
            id="guestPeriod"
            value={period}
            onChange={(e) => setPeriod(e.target.value as Period)}
            className={selectClass}
          >
            {PERIODS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="guestVenue"
            className="mb-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-hop-white/40"
          >
            Venue
          </label>
          <select
            id="guestVenue"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className={selectClass}
          >
            <option value="all">All venues</option>
            {VENUES.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {period === "custom" && (
        <div className="rounded-xl border border-hop-green/15 bg-white/[0.03] px-4 py-3">
          <DateRangeFields
            from={custom.from}
            to={custom.to}
            onFromChange={handleCustomFrom}
            onToChange={handleCustomTo}
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <DownloadExcelButton from={from} to={to} venue={venue} />
        <SendReportButton from={from} to={to} venue={venue} />
      </div>

      <GuestList
        key={`guests-${refreshKey}-${from}-${to}-${venue}`}
        from={from}
        to={to}
        venue={venue}
      />

      <ClearDataButton onCleared={() => setRefreshKey((k) => k + 1)} />
    </div>
  );
}
