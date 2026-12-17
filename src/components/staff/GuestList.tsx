"use client";

import { useEffect, useState } from "react";
import { getSpecialOccasionLabel, hasSpecialOccasion } from "@/data/occasions";
import {
  formatTime,
  reservationBookingSourceLabel,
  reservationEntryTypeLabel,
  reservationServiceWindowLabel,
  reservationVenueLabel,
  type ReservationRecord,
} from "@/lib/reservations";
import { getServiceWindow } from "@/lib/service-windows";
import { AddReminderForm } from "./AddReminderForm";
import { GlassCard } from "./GlassCard";
import { SetOccasionForm } from "./SetOccasionForm";
import { WhatsAppIconButton } from "./WhatsAppIconButton";

type ExpandedPanel = { id: string; type: "reminder" | "occasion" } | null;

export function GuestList({
  from,
  to,
  venue,
}: {
  from: string;
  to: string;
  venue: string;
}) {
  return <GuestListResults key={`${from}-${to}-${venue}`} from={from} to={to} venueFilter={venue} />;
}

function GuestListResults({
  from,
  to,
  venueFilter,
}: {
  from: string;
  to: string;
  venueFilter: string;
}) {
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<ExpandedPanel>(null);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ from, to });
    if (venueFilter !== "all") params.set("venue", venueFilter);

    fetch(`/api/reservations?${params}`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && !data.error) setReservations(data.reservations ?? []);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [from, to, venueFilter]);

  function updateReservation(updated: ReservationRecord) {
    setReservations((list) => list.map((r) => (r.id === updated.id ? updated : r)));
    setExpanded(null);
  }

  function togglePanel(id: string, type: "reminder" | "occasion") {
    setExpanded((current) =>
      current?.id === id && current.type === type ? null : { id, type },
    );
  }

  if (loading) {
    return (
      <GlassCard>
        <p className="py-6 text-center text-sm text-hop-white/40 animate-pulse">
          Loading guests…
        </p>
      </GlassCard>
    );
  }

  if (reservations.length === 0) {
    return (
      <GlassCard>
        <p className="py-6 text-center text-sm text-hop-white/40">
          No guests for this period{venueFilter !== "all" ? " at this venue" : ""}.
        </p>
      </GlassCard>
    );
  }

  const totalGuests = reservations.reduce((sum, r) => sum + r.partySize, 0);

  return (
    <div className="space-y-3">
    <p className="text-xs text-hop-white/45">
      <span className="font-semibold text-[#85d985]">{totalGuests} guests</span>
      {" · "}
      {reservations.length} entries
    </p>
    <ul className="space-y-3">
      {reservations.map((r) => (
        <li key={r.id}>
          <GlassCard className="!p-4">
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="truncate text-base font-semibold text-hop-white">
                    {r.guestName}
                  </p>
                  <div className="flex shrink-0 items-center gap-2">
                    <WhatsAppIconButton mobileNo={r.mobileNo} guestName={r.guestName} />
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-wide ${
                        r.entryType === "reserved"
                          ? "border-hop-green/40 bg-hop-green/15 text-hop-green"
                          : "border-white/15 bg-white/5 text-hop-white/55"
                      }`}
                    >
                      {reservationEntryTypeLabel(r.entryType)}
                    </span>
                  </div>
                </div>
                <p className="mt-0.5 text-sm text-hop-white/45">{r.mobileNo}</p>
                <p className="mt-1 text-lg font-bold text-hop-green-light">
                  {r.partySize}
                  <span className="ml-1 text-[0.65rem] font-normal text-hop-white/40">pax</span>
                </p>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap gap-2">
              <span className="inline-block rounded-full border border-[#74c274]/30 bg-[#74c274]/10 px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide text-[#74c274]">
                {reservationVenueLabel(r.venue)}
              </span>
              <span className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide text-sky-300">
                {reservationBookingSourceLabel(r.bookingSource)}
              </span>
              {hasSpecialOccasion(r.specialOccasion) && (
                <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide text-amber-200">
                  {getSpecialOccasionLabel(r.specialOccasion, r.specialOccasionLabel)}
                </span>
              )}
              <span
                className={`inline-block rounded-full border px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide ${
                  getServiceWindow(r.createdAt) === "dinner"
                    ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                    : getServiceWindow(r.createdAt) === "lunch"
                      ? "border-[#74c274]/30 bg-[#74c274]/10 text-[#74c274]"
                      : "border-white/15 bg-white/5 text-hop-white/45"
                }`}
              >
                {reservationServiceWindowLabel(r.createdAt)}
              </span>
              {from !== to && (
                <span className="text-[0.65rem] text-hop-white/35">{r.visitDate}</span>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3 text-[0.65rem] text-hop-white/35">
              <span>{r.staffType}</span>
              <span>{formatTime(r.createdAt)} IST</span>
            </div>

            <div className="mt-2 flex gap-3">
              <button
                type="button"
                onClick={() => togglePanel(r.id, "reminder")}
                className="text-[0.65rem] font-semibold uppercase tracking-wide text-hop-white/40 transition hover:text-[#74c274]"
              >
                {expanded?.id === r.id && expanded.type === "reminder" ? "− Reminder" : "+ Reminder"}
              </button>
              <button
                type="button"
                onClick={() => togglePanel(r.id, "occasion")}
                className="text-[0.65rem] font-semibold uppercase tracking-wide text-hop-white/40 transition hover:text-amber-300"
              >
                {expanded?.id === r.id && expanded.type === "occasion"
                  ? "− Occasion"
                  : hasSpecialOccasion(r.specialOccasion)
                    ? "Edit occasion"
                    : "+ Occasion"}
              </button>
            </div>

            {expanded?.id === r.id && expanded.type === "reminder" && (
              <AddReminderForm
                guestName={r.guestName}
                mobileNo={r.mobileNo}
                venue={r.venue}
                reservationId={r.id}
                specialOccasion={r.specialOccasion}
                specialOccasionLabel={r.specialOccasionLabel}
                onSaved={() => setExpanded(null)}
                onCancel={() => setExpanded(null)}
              />
            )}

            {expanded?.id === r.id && expanded.type === "occasion" && (
              <SetOccasionForm
                reservation={r}
                onSaved={updateReservation}
                onCancel={() => setExpanded(null)}
              />
            )}
          </GlassCard>
        </li>
      ))}
    </ul>
    </div>
  );
}
