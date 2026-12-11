import { NextRequest, NextResponse } from "next/server";


const BACKEND_API_URL = process.env.BACKEND_API_URL ?? "http://localhost:5001";


export async function GET(req: NextRequest) {
  try {
    const cookie = req.headers.get("cookie");

    const searchParams = req.nextUrl.searchParams;

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/notifications?${searchParams.toString()}`, {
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
    });
  } catch (error) {
    console.error("Get notifications BFF error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch notifications"
      },
      {
        status: 500
      });
  }
}