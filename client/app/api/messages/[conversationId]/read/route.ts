import { NextRequest, NextResponse } from "next/server";

const BACKEND_API_URL = process.env.BACKEND_API_URL;

interface RouteContext {
  params: Promise<{ conversationId: string }>;
}


export async function PATCH(req: NextRequest, { params }: RouteContext) {
  try {
    const cookie = req.headers.get("cookie");

    if (!cookie) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { conversationId } = await params;

    if (!conversationId) {
      return NextResponse.json(
        { success: false, message: "Conversation ID is required" },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/messages/${encodeURIComponent(conversationId)}/messages/read`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(cookie && { Cookie: cookie })
      },
      cache: "no-store"
    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    });

  } catch (error) {
    console.error("Mark messages as read BFF error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to mark messages as read" },
      { status: 500 }
    );
  }
}