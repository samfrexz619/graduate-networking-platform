import { NextRequest, NextResponse } from "next/server";


const BACKEND_API_URL = process.env.BACKEND_API_URL ?? "http://localhost:5001";


export async function POST(req: NextRequest) {

  try {
    const cookie = req.headers.get("cookie");
    const body = await req.json();

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/profile`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(cookie && { Cookie: cookie })
      },
      body: JSON.stringify(body)
    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    });
  } catch (error) {
    console.error("Create profile BFF error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to connect to profile service",
      },
      {
        status: 500,
      }
    );
  }
};

export async function PATCH(req: NextRequest) {
  try {
    const cookie = req.headers.get("cookie");
    const body = await req.json();

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/profile`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(cookie && { Cookie: cookie })
      },
      body: JSON.stringify(body)
    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    })

  } catch (error) {
    console.error("Update profile BFF error:", error);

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