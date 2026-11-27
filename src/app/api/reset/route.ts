import { NextResponse } from "next/server";
import { resetDemo } from "@/lib/db";

export async function POST() {
  try {
    resetDemo();
    return NextResponse.json({
      success: true,
      message: "Database demo state reset successfully (all swipes and matches cleared).",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to reset demo state" },
      { status: 500 }
    );
  }
}
