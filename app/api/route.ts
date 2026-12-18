import { NextResponse } from "next/server";
import { GET_SHEET } from "./sheet";
import { GET_CLOUDINARY } from "./cloudinary";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  // Google Sheets
  if (searchParams.has("token")) {
    return GET_SHEET(req);
  }

  // Cloudinary
  return GET_CLOUDINARY(req);
}
