import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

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

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/ai/career/recommendations`, {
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
    console.error("Career recommendations GET error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve recommendations." },
      { status: 500 }
    );
  }
}


export async function POST(req: NextRequest) {
  try {
    const cookie = req.headers.get("cookie");

    if (!cookie) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/ai/career/recommendations`, {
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
    console.error("Career recommendations GET error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve recommendations." },
      { status: 500 }
    );
  }

}