"use client";

import { useEffect, useState } from "react";
import { getSpecialOccasionLabel, hasSpecialOccasion } from "@/data/occasions";
import {
  formatDateTimeIST,
  reservationBookingSourceLabel,
  reservationEntryTypeLabel,
  reservationServiceWindowLabel,
  reservationVenueLabel,
  type ReservationRecord,
} from "@/lib/reservations";
import { AddReminderForm } from "./AddReminderForm";
import { GlassCard } from "./GlassCard";
import { SetOccasionForm } from "./SetOccasionForm";
import { WhatsAppIconButton } from "./WhatsAppIconButton";

type Panel = "menu" | "reminder" | "occasion";
type OpenRow = { id: string; panel: Panel } | null;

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
  const [open, setOpen] = useState<OpenRow>(null);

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
    setOpen({ id: updated.id, panel: "menu" });
  }

  function toggleMenu(id: string) {
    setOpen((current) => (current?.id === id ? null : { id, panel: "menu" }));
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
    <div className="space-y-2">
      <p className="text-xs text-hop-white/45">
        <span className="font-semibold text-[#85d985]">{totalGuests} guests</span>
        {" · "}
        {reservations.length} entries
      </p>

      <ul className="divide-y divide-white/5 overflow-hidden rounded-2xl border border-hop-green/15 bg-white/[0.03]">
        {reservations.map((r) => {
          const isOpen = open?.id === r.id;
          const occasion = hasSpecialOccasion(r.specialOccasion)
            ? getSpecialOccasionLabel(r.specialOccasion, r.specialOccasionLabel)
            : "";

          return (
            <li key={r.id} className="px-3 py-2.5">
              <div className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-hop-white">
                      {r.guestName}
                    </p>
                    <p className="shrink-0 text-sm font-bold text-hop-green-light">
                      {r.partySize}
                      <span className="ml-0.5 text-[0.6rem] font-normal text-hop-white/40">
                        pax
                      </span>
                    </p>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-hop-white/45">
                    {r.mobileNo}
                    <span className="text-hop-white/25"> · </span>
                    {formatDateTimeIST(r.createdAt)}
                    {occasion && (
                      <>
                        <span className="text-hop-white/25"> · </span>
                        <span className="text-amber-200/80">{occasion}</span>
                      </>
                    )}
                  </p>
                </div>

                <WhatsAppIconButton mobileNo={r.mobileNo} guestName={r.guestName} />

                <button
                  type="button"
                  onClick={() => toggleMenu(r.id)}
                  aria-label="More options"
                  aria-expanded={isOpen}
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${
                    isOpen
                      ? "border-hop-green/50 bg-hop-green/20 text-hop-green-light"
                      : "border-white/10 bg-white/5 text-hop-white/55 hover:border-hop-green/30"
                  }`}
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <circle cx="12" cy="5" r="1.8" />
                    <circle cx="12" cy="12" r="1.8" />
                    <circle cx="12" cy="19" r="1.8" />
                  </svg>
                </button>
              </div>

              {isOpen && (
                <div className="mt-2.5 space-y-2.5 rounded-xl border border-white/5 bg-black/30 p-3">
                  <div className="flex flex-wrap gap-1.5 text-[0.65rem] uppercase tracking-wide">
                    <Tag>{reservationVenueLabel(r.venue)}</Tag>
                    <Tag>{reservationEntryTypeLabel(r.entryType)}</Tag>
                    <Tag>{reservationBookingSourceLabel(r.bookingSource)}</Tag>
                    <Tag>{reservationServiceWindowLabel(r.createdAt)}</Tag>
                    <Tag>{r.staffType}</Tag>
                  </div>

                  <div className="flex gap-2">
                    <ActionButton
                      active={open?.panel === "reminder"}
                      onClick={() =>
                        setOpen({
                          id: r.id,
                          panel: open?.panel === "reminder" ? "menu" : "reminder",
                        })
                      }
                    >
                      Reminder
                    </ActionButton>
                    <ActionButton
                      active={open?.panel === "occasion"}
                      onClick={() =>
                        setOpen({
                          id: r.id,
                          panel: open?.panel === "occasion" ? "menu" : "occasion",
                        })
                      }
                    >
                      {occasion ? "Edit occasion" : "Occasion"}
                    </ActionButton>
                  </div>

                  {open?.panel === "reminder" && (
                    <AddReminderForm
                      guestName={r.guestName}
                      mobileNo={r.mobileNo}
                      venue={r.venue}
                      reservationId={r.id}
                      specialOccasion={r.specialOccasion}
                      specialOccasionLabel={r.specialOccasionLabel}
                      onSaved={() => setOpen({ id: r.id, panel: "menu" })}
                      onCancel={() => setOpen({ id: r.id, panel: "menu" })}
                    />
                  )}

                  {open?.panel === "occasion" && (
                    <SetOccasionForm
                      reservation={r}
                      onSaved={updateReservation}
                      onCancel={() => setOpen({ id: r.id, panel: "menu" })}
                    />
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-hop-white/60">
      {children}
    </span>
  );
}

function ActionButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold uppercase tracking-wide transition active:scale-[0.98] ${
        active
          ? "border-hop-green/50 bg-hop-green/20 text-hop-green-light"
          : "border-white/10 bg-white/5 text-hop-white/60 hover:border-hop-green/30"
      }`}
    >
      {children}
    </button>
  );
}
