import { NextRequest, NextResponse } from "next/server";



type RouteContext = {
  params: Promise<{
    notificationId: string;
  }>;
};


const BACKEND_API_URL = process.env.BACKEND_API_URL ?? "http://localhost:5001";


export async function PATCH(req: NextRequest, {params}: RouteContext) {
  try {
    const cookie = req.headers.get("cookie");

    const { notificationId} = await params;

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/notifications/${encodeURIComponent(notificationId)}/read`, {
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
    console.error("Get notifications BFF error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update notification"
      },
      {
        status: 500
      });
  }
}