import { NextRequest, NextResponse } from "next/server";


const BACKEND_API_URL = process.env.BACKEND_API_URL;


interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(req: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const cookie = req.headers.get("cookie");

    if (!cookie) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }
    const body = await req.json();

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/opportunities/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(cookie && { Cookie: cookie })
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    });

  } catch (error) {
    console.error("Update opportunity BFF error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update opportunity.",
      },
      { status: 500 }
    );
  }
};


export async function DELETE(req: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const cookie = req.headers.get("cookie");

    if (!cookie) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/opportunities/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...(cookie && { Cookie: cookie })
      },
      cache: "no-store",
    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    });

  } catch (error) {
    console.error("Delete opportunity BFF error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete opportunity.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const cookie = req.headers.get("cookie");

    if (!cookie) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_API_URL}/api/v1/opportunities/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(cookie && { Cookie: cookie })
      },
      cache: "no-store",
    });

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Unable to retrieve opportunity." },
      { status: 500 }
    );
  }
}