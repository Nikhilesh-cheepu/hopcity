import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { normalizeIndianMobile } from "@/lib/mobile";

export async function GET() {
  if (!db?.waitlistSignup) {
    return NextResponse.json(
      { error: "Database not configured." },
      { status: 503 },
    );
  }

  try {
    const rows = await db.waitlistSignup.findMany({
      orderBy: { createdAt: "desc" },
      take: 500,
    });

    return NextResponse.json({
      count: rows.length,
      signups: rows.map((r) => ({
        id: r.id,
        name: r.name,
        mobileNo: r.mobileNo,
        createdAt: r.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    console.error("Waitlist fetch error:", error);
    return NextResponse.json({ error: "Failed to load entry list." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!db?.waitlistSignup) {
    return NextResponse.json(
      { error: "Database not configured. Add Railway URLs to .env.local." },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const mobileNormalized = normalizeIndianMobile(
      typeof body.mobileNo === "string" ? body.mobileNo : "",
    );

    if (!name || name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 },
      );
    }

    if (!mobileNormalized) {
      return NextResponse.json(
        { error: "Enter a valid Indian mobile (+91 or 10 digits)." },
        { status: 400 },
      );
    }

    await db.waitlistSignup.create({
      data: { name, mobileNo: mobileNormalized },
    });

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { success: true, message: "You’re already on the list." },
        { status: 200 },
      );
    }

    console.error("Waitlist signup error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
