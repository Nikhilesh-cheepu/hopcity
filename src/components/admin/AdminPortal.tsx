"use client";

import { EntryListAdmin } from "@/components/staff/EntryListAdmin";
import { clearAdminAuthentication } from "@/lib/admin-auth";

export function AdminPortal() {
  function handleLogout() {
    clearAdminAuthentication();
    window.location.reload();
  }

  return (
    <div className="mx-auto w-full max-w-lg space-y-4 pb-8 sm:max-w-xl">
      <header className="text-center">
        <p className="hop-text-brand text-[0.65rem] font-semibold uppercase tracking-[0.28em]">
          Admin Portal
        </p>
        <h1 className="mt-1 text-xl font-bold text-hop-white sm:text-2xl">
          Premium Entry List
        </h1>
        <p className="mt-2 text-sm text-hop-white/45">
          Website First Entry List signups — separate from staff check-ins.
        </p>
      </header>

      <EntryListAdmin />

      <button
        type="button"
        onClick={handleLogout}
        className="w-full rounded-xl border border-white/10 py-3 text-xs font-semibold uppercase tracking-wide text-hop-white/40 transition hover:text-hop-white/70"
      >
        Log out of Admin
      </button>
    </div>
  );
}
