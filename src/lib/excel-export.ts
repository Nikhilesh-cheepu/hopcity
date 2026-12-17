import ExcelJS from "exceljs";
import { getSpecialOccasionLabel } from "@/data/occasions";
import {
  formatDateRangeLabel,
  formatTime,
  reservationBookingSourceLabel,
  reservationEntryTypeLabel,
  reservationVenueLabel,
  type ReservationRecord,
} from "@/lib/reservations";

const HEADERS = [
  "Entry No.",
  "Visit Date",
  "Check-in Time",
  "Guest Name",
  "Mobile No.",
  "No. of People",
  "Venue",
  "Entry Type",
  "Booking Source",
  "Occasion",
  "Staff Type",
] as const;

const COLUMN_WIDTHS = [10, 14, 14, 22, 14, 14, 14, 12, 16, 16, 14];

function toRow(r: ReservationRecord, index: number): (string | number)[] {
  return [
    index + 1,
    r.visitDate,
    formatTime(r.createdAt),
    r.guestName,
    r.mobileNo,
    r.partySize,
    reservationVenueLabel(r.venue),
    reservationEntryTypeLabel(r.entryType),
    reservationBookingSourceLabel(r.bookingSource),
    getSpecialOccasionLabel(r.specialOccasion, r.specialOccasionLabel) || "—",
    r.staffType,
  ];
}

/** Real .xlsx workbook with titled sheet + Excel Table. */
export async function buildReservationsExcelBuffer(
  rows: ReservationRecord[],
  from: string,
  to: string,
): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Hopcity Staff Portal";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("Guest List", {
    views: [{ state: "frozen", ySplit: 3 }],
  });

  sheet.mergeCells("A1:K1");
  const title = sheet.getCell("A1");
  title.value = "Hopcity Brew.co — Guest Entries";
  title.font = { bold: true, size: 16, color: { argb: "FF1F4E2E" } };
  title.alignment = { vertical: "middle", horizontal: "left" };
  sheet.getRow(1).height = 24;

  sheet.mergeCells("A2:K2");
  const subtitle = sheet.getCell("A2");
  subtitle.value = `Period: ${formatDateRangeLabel(from, to)}  |  Total entries: ${rows.length}  |  Downloaded: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`;
  subtitle.font = { size: 10, color: { argb: "FF555555" } };
  sheet.getRow(2).height = 18;

  const headerRowNumber = 3;
  const data = rows.map((r, i) => toRow(r, i));

  // Ensure at least header exists for empty exports
  sheet.addTable({
    name: "GuestEntries",
    ref: `A${headerRowNumber}`,
    headerRow: true,
    totalsRow: false,
    style: {
      theme: "TableStyleMedium2",
      showRowStripes: true,
    },
    columns: HEADERS.map((name) => ({ name, filterButton: true })),
    rows: data.length > 0 ? data : [],
  });

  COLUMN_WIDTHS.forEach((width, i) => {
    sheet.getColumn(i + 1).width = width;
  });

  const headerRow = sheet.getRow(headerRowNumber);
  headerRow.font = { bold: true, color: { argb: "FFFFFFFF" } };
  headerRow.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
  headerRow.height = 20;

  for (let col = 1; col <= HEADERS.length; col++) {
    const cell = headerRow.getCell(col);
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF2D6B4A" },
    };
  }

  // Center numeric / short columns
  for (let r = headerRowNumber + 1; r <= headerRowNumber + data.length; r++) {
    sheet.getCell(r, 1).alignment = { horizontal: "center" };
    sheet.getCell(r, 6).alignment = { horizontal: "center" };
  }

  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}

export function excelFilename(from: string, to: string): string {
  if (from === to) return `hopcity-guests-${from}.xlsx`;
  return `hopcity-guests-${from}_to_${to}.xlsx`;
}
