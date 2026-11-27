import { NextRequest, NextResponse } from "next/server";
import { recordSwipe } from "@/lib/db";

export async function POST(request: NextRequest) {
  let body: any;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Malformed request. Valid JSON body required." },
      { status: 400 }
    );
  }

  const { profileId, action } = body || {};

  if (!profileId || typeof profileId !== "string") {
    return NextResponse.json(
      { success: false, error: "Missing or invalid 'profileId' (must be a non-empty string)." },
      { status: 400 }
    );
  }

  if (!action || !["like", "pass"].includes(action)) {
    return NextResponse.json(
      { success: false, error: "Missing or invalid 'action'. Must be either 'like' or 'pass'." },
      { status: 400 }
    );
  }

  try {
    const result = recordSwipe(profileId, action as "like" | "pass");

    if (!result) {
      return NextResponse.json(
        { success: false, error: `Profile with id '${profileId}' was not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      profileId,
      action,
      isMatch: result.isMatch,
      matchedProfile: result.matchedProfile || null,
    });
  } catch (error: any) {
    if (error.message?.includes("not found")) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || "Failed to process swipe" },
      { status: 500 }
    );
  }
}
