import { NextRequest, NextResponse } from "next/server";
import { recordSwipe } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { profileId, action } = body;

    if (!profileId || !action || !["like", "pass"].includes(action)) {
      return NextResponse.json(
        { success: false, error: "Invalid payload. profileId and action ('like' | 'pass') required." },
        { status: 400 }
      );
    }

    const result = recordSwipe(profileId, action);

    return NextResponse.json({
      success: true,
      profileId,
      action,
      isMatch: result.isMatch,
      matchedProfile: result.matchedProfile || null,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to record swipe" },
      { status: 500 }
    );
  }
}
