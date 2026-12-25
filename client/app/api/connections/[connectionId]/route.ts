import { NextRequest, NextResponse } from "next/server";

const BACKEND_API_URL = process.env.BACKEND_API_URL;



interface RouteContext {
  params: Promise<{
    connectionId: string;
  }>;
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

    const { connectionId } = await params;

    if (!connectionId) {
      return NextResponse.json(
        { success: false, message: "User ID is required." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/connections/${encodeURIComponent(connectionId)}`, {
      method: "POST",
      headers: {
        Cookie: cookie,
      },
      cache: "no-store",
    });

    const data = await backendResponse.json();
    return NextResponse.json(data, {
      status: backendResponse.status
    });
  } catch (error) {
    console.error("Send connection request BFF error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to send connection request.",
      },
      { status: 500 }
    );
  }
}