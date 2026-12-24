import { NextRequest, NextResponse } from "next/server";

const BACKEND_API_URL = process.env.BACKEND_API_URL;

const allowedActions = ["accept", "reject", "cancel"] as const;

type ConnectionAction = (typeof allowedActions)[number];

interface RouteContext {
  params: Promise<{
    connectionId: string;
    action: string;
  }>;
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

    const { connectionId, action } = await params;

    if (!connectionId || !allowedActions.includes(action as ConnectionAction)) {
      return NextResponse.json(
        { success: false, message: "Invalid connection action." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/connections/${connectionId}/${action}`, {
      method: "PATCH",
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
    console.error("Connection action BFF error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process the connection request.",
      },
      { status: 500 }
    );
  }
}