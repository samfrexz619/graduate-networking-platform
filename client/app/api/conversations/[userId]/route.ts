import { NextRequest, NextResponse } from "next/server";

const BACKEND_API_URL = process.env.BACKEND_API_URL;

interface RouteContext {
  params: Promise<{
    userId: string;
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
    const { userId } = await params;

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/conversations/${encodeURIComponent(userId)}`, {
      method: "POST",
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
    console.error("Create conversation BFF error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create conversation",
      },
      { status: 500 }
    );
  }
}