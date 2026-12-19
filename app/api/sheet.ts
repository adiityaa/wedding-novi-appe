import { NextResponse } from "next/server";

const SHEET_ID = "1T3nqbqkvs6FJXmZZ2q6b_kRkObcN-ni9r5nhsJfZYUI";
const SHEET_NAME = "Guest List Simpeng";

export async function GET_SHEET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "Token missing" }, { status: 400 });
  }

  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(
    SHEET_NAME,
  )}`;

  const res = await fetch(url);
  const text = await res.text();

  // Google JSON cleanup
  const json = JSON.parse(text.substring(47).slice(0, -2));
  const rows = json.table.rows;

  for (const row of rows) {
    const cells = row.c.map((c: { v: any }) => c?.v || "");

    if (cells[9] === token && cells[2]) {
      return NextResponse.json({ name: cells[2] });
    }

    if (cells[24] === token && cells[17]) {
      return NextResponse.json({ name: cells[17] });
    }
  }

  return NextResponse.json({ error: "Token not found" }, { status: 404 });
}

export async function GET(req: Request) {
  return GET_SHEET(req);
}
