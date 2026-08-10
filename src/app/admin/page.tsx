import type { Metadata } from "next";
import { AdminGate } from "@/components/admin/AdminGate";
import { AdminPortal } from "@/components/admin/AdminPortal";

export const metadata: Metadata = {
  title: "Admin | Hopcity Brew.co",
  description: "Premium Entry List admin for Hopcity Brew.co.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="relative min-h-[100dvh] px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(116,194,116,0.14)_0%,_transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(116,194,116,0.08)_0%,_transparent_45%)]" />

      <div className="relative z-10 pt-2">
        <AdminGate>
          <AdminPortal />
        </AdminGate>
      </div>
    </div>
  );
}
