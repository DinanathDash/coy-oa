import { NextResponse } from "next/server";
import { getFeed } from "@/lib/db";

export async function GET() {
  try {
    const profiles = getFeed();
    return NextResponse.json({
      success: true,
      count: profiles.length,
      profiles,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to retrieve feed" },
      { status: 500 }
    );
  }
}
