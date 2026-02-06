import { NextRequest, NextResponse } from "next/server";
import { getClientRequests, validateClient } from "@/lib/services/request-service";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;

    const client = await validateClient(token);
    if (!client) {
      return NextResponse.json(
        { error: "Invalid or inactive client token" },
        { status: 403 }
      );
    }

    const requests = await getClientRequests(token);
    return NextResponse.json({ client, requests });
  } catch (error) {
    console.error("Error fetching requests:", error);
    return NextResponse.json(
      { error: "Failed to fetch requests" },
      { status: 500 }
    );
  }
}
