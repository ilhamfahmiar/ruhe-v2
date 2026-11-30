import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.formData();
    const result: Record<string, string> = {};
    data.forEach((value, key) => {
      result[key] = value.toString();
    });
    console.log("[Survey submitted]", result);
    return NextResponse.redirect(new URL("/?survey=success", req.url));
  } catch {
    return NextResponse.json({ error: "Failed to process" }, { status: 500 });
  }
}
