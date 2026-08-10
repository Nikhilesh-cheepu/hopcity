"use client";

import { useEffect, useState } from "react";
import { formatDateTimeIST } from "@/lib/reservations";
import { GlassCard } from "./GlassCard";

type Signup = {
  id: string;
  name: string;
  mobileNo: string;
  createdAt: string;
};

export function EntryListAdmin() {
  const [signups, setSignups] = useState<Signup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    fetch("/api/waitlist")
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data.error) {
          setError(data.error);
          return;
        }
        setSignups(data.signups ?? []);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load entry list.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <GlassCard>
        <p className="py-6 text-center text-sm text-hop-white/40 animate-pulse">
          Loading entry list…
        </p>
      </GlassCard>
    );
  }

  if (error) {
    return (
      <GlassCard>
        <p className="py-6 text-center text-sm text-red-400">{error}</p>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-hop-green/15 bg-white/[0.03] px-3 py-2.5">
        <p className="text-[0.6rem] uppercase tracking-[0.16em] text-hop-white/40">
          Premium Entry List
        </p>
        <p className="mt-1 text-lg font-semibold text-[#85d985]">
          {signups.length}{" "}
          <span className="text-sm font-normal text-hop-white/45">guests registered</span>
        </p>
      </div>

      {signups.length === 0 ? (
        <GlassCard>
          <p className="py-6 text-center text-sm text-hop-white/40">
            No signups yet. Entries from the homepage will appear here.
          </p>
        </GlassCard>
      ) : (
        <ul className="space-y-2">
          {signups.map((s, i) => (
            <li key={s.id}>
              <GlassCard className="!p-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-hop-white">
                      <span className="mr-2 text-hop-white/30">{i + 1}.</span>
                      {s.name}
                    </p>
                    <p className="mt-0.5 text-sm text-hop-white/50">{s.mobileNo}</p>
                  </div>
                  <p className="shrink-0 text-[0.65rem] text-hop-white/35">
                    {formatDateTimeIST(s.createdAt)}
                  </p>
                </div>
              </GlassCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
