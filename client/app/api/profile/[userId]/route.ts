import { NextRequest, NextResponse } from "next/server";


const BACKEND_API_URL = process.env.BACKEND_API_URL ?? "http://localhost:5001";

interface RouteParams {
  params: Promise<{ userId: string }>;
}

export async function GET(
  req: NextRequest,
  { params }: RouteParams
) {
  try {
    const { userId } = await params;

    const cookie = req.headers.get("cookie");

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "User ID is required." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/profile/${encodeURIComponent(userId)}`, {
      method: "GET",
      headers: {
        ...(cookie && { Cookie: cookie })
      },
      cache: "no-store"
    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    });
  } catch (error) {
    console.error("Get public profile BFF error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to connect to profile service"
      },
      {
        status: 500
      }
    );
  }
}