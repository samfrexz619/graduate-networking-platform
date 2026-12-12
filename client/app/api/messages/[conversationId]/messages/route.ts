import { NextRequest, NextResponse } from "next/server";

const BACKEND_API_URL = process.env.BACKEND_API_URL;

interface RouteContext {
  params: Promise<{ conversationId: string }>;
}


export async function GET(req: NextRequest, { params }: RouteContext) {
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

    const searchParams = req.nextUrl.searchParams.toString();
    const queryString = searchParams ? `?${searchParams}` : "";

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/messages/${encodeURIComponent(conversationId)}/messages${queryString}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(cookie && { Cookie: cookie })
      },
      cache: "no-store"
    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    })
  } catch (error) {
    console.error("Get messages BFF error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve messages" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest, { params }: RouteContext) {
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

    const body = await req.json();

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/messages/${encodeURIComponent(conversationId)}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(cookie && { Cookie: cookie })
      },
      body: JSON.stringify(body),
      cache: "no-store"

    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    })
  } catch (error) {
    console.error("Send message BFF error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to send message" },
      { status: 500 }
    );
  }
}