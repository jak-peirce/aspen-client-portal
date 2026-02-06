import { NextRequest, NextResponse } from "next/server";
import { createRequest, validateClient } from "@/lib/services/request-service";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const token = formData.get("token") as string;
    const changeType = formData.get("changeType") as string;
    const description = formData.get("description") as string;
    const priority = formData.get("priority") as string;
    const contactEmail = formData.get("contactEmail") as string;
    const files = formData.getAll("files") as File[];

    if (!token || !changeType || !description || !priority || !contactEmail) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const client = await validateClient(token);
    if (!client) {
      return NextResponse.json(
        { error: "Invalid or inactive client token" },
        { status: 403 }
      );
    }

    const validFiles = files.filter((f) => f.size > 0);
    const result = await createRequest({
      token,
      changeType,
      description,
      priority,
      contactEmail,
      files: validFiles,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Error creating request:", error);
    return NextResponse.json(
      { error: "Failed to create request" },
      { status: 500 }
    );
  }
}
