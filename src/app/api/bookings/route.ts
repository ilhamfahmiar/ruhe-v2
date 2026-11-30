import { NextResponse } from "next/server";
import { RUHE_PACKAGES } from "@/data/ruhe";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { packageId, tripDate, shirtSize, quantity, fullName, email, whatsapp } =
      body;

    if (!packageId || !tripDate || !fullName || !email || !whatsapp) {
      return NextResponse.json(
        { error: "Mohon lengkapi seluruh kolom wajib." },
        { status: 400 }
      );
    }

    const pkg = RUHE_PACKAGES.find((p) => p.id === packageId);
    if (!pkg) {
      return NextResponse.json(
        { error: "Paket tidak ditemukan." },
        { status: 404 }
      );
    }

    const qty = Math.min(10, Math.max(1, Number(quantity) || 1));
    const totalIdr = pkg.priceIdr * qty;
    const totalFormatted = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(totalIdr);

    const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    const bookingCode = `RUHE-${Date.now().toString().slice(-4)}-${randomSuffix}`;

    return NextResponse.json(
      {
        status: "reserved",
        bookingCode,
        packageId: pkg.id,
        packageName: pkg.name,
        tripDate,
        shirtSize: shirtSize || "L",
        quantity: qty,
        totalIdr,
        totalFormatted,
        createdAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}

