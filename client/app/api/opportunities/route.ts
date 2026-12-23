import { NextRequest, NextResponse } from "next/server";


const BACKEND_API_URL = process.env.BACKEND_API_URL;


export async function POST(req: NextRequest) {
  try {
    const cookie = req.headers.get("cookie");

    if (!cookie) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/opportunities`, {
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
    });

  } catch (error) {
    console.error("Create opportunity BFF error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create opportunity.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const cookie = req.headers.get("cookie");

    if (!cookie) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const searchParams = req.nextUrl.searchParams.toString();

    const backendUrl = new URL(
      `${BACKEND_API_URL}/api/v1/opportunities`
    );

    if (searchParams) {
      backendUrl.search = searchParams;
    }

    const backendResponse = await fetch(backendUrl.toString(), {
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
    console.error("Get published opportunities BFF error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to retrieve opportunities.",
      },
      { status: 500 }
    );
  }
}