import { db } from "@/lib/db";
import { buildReservationsExcelBuffer, excelFilename } from "@/lib/excel-export";
import { parseDateRange, type ReservationRecord } from "@/lib/reservations";

function serialize(r: {
  id: string;
  staffType: string;
  entryType: string;
  bookingSource?: string | null;
  specialOccasion?: string | null;
  specialOccasionLabel?: string | null;
  guestName: string;
  mobileNo: string;
  partySize: number;
  venue: string;
  visitDate: Date;
  createdAt: Date;
}): ReservationRecord {
  return {
    id: r.id,
    staffType: r.staffType,
    entryType: r.entryType,
    bookingSource: r.bookingSource ?? "direct",
    specialOccasion: r.specialOccasion ?? "none",
    specialOccasionLabel: r.specialOccasionLabel ?? null,
    guestName: r.guestName,
    mobileNo: r.mobileNo,
    partySize: r.partySize,
    venue: r.venue,
    visitDate: r.visitDate.toISOString().slice(0, 10),
    createdAt: r.createdAt.toISOString(),
  };
}

export async function GET(request: Request) {
  if (!db?.reservation) {
    return new Response("Database not configured.", { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const venue = searchParams.get("venue");

  if (!from || !to) {
    return new Response("Provide from and to query params.", { status: 400 });
  }

  try {
    const dateFilter = parseDateRange(from, to);
    const rows = await db.reservation.findMany({
      where: {
        visitDate: dateFilter,
        ...(venue && venue !== "all" ? { venue } : {}),
      },
      orderBy: [{ visitDate: "asc" }, { createdAt: "asc" }],
    });

    const buffer = await buildReservationsExcelBuffer(
      rows.map(serialize),
      from,
      to,
    );
    const filename = excelFilename(from, to);

    return new Response(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Export failed.";
    return new Response(message, { status: 500 });
  }
}
