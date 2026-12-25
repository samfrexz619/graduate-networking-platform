import { NextRequest, NextResponse } from "next/server";

const BACKEND_API_URL = process.env.BACKEND_API_URL;


export async function GET(req: NextRequest) {
  try {
    const cookie = req.headers.get("cookie");

    if (!cookie) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (!BACKEND_API_URL) {
      throw new Error("BACKEND_API_URL is not configured");
    }

    const queryString = req.nextUrl.searchParams.toString();

    const backendUrl = new URL(
      `${BACKEND_API_URL}/api/v1/connections/recommendations`,
    );

    if (queryString) {
      backendUrl.search = queryString;
    }

    const backendResponse = await fetch(backendUrl.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookie
      },
      cache: "no-store"
    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    })

  } catch (error) {
    console.error("Get recommendation BFF error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve networking recommendations." },
      { status: 500 }
    );
  }
}