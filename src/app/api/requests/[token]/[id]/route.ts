import { NextRequest, NextResponse } from "next/server";
import { getRequestDetail, validateClient } from "@/lib/services/request-service";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ token: string; id: string }> }
) {
  try {
    const { token, id } = await params;

    const client = await validateClient(token);
    if (!client) {
      return NextResponse.json(
        { error: "Invalid or inactive client token" },
        { status: 403 }
      );
    }

    const request = await getRequestDetail(token, id);
    if (!request) {
      return NextResponse.json(
        { error: "Request not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ client, request });
  } catch (error) {
    console.error("Error fetching request:", error);
    return NextResponse.json(
      { error: "Failed to fetch request" },
      { status: 500 }
    );
  }
}
