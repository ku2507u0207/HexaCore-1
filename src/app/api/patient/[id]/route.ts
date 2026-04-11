import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Patient from "@/models/Patient";
import { getUserFromRequest } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();
    const { status } = body;

    const validStatuses = ["Waiting", "In Progress", "Completed", "Cancelled"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    // Users can only cancel their own records
    const patient = await Patient.findOne({
      _id: params.id,
      userId: user.userId,
    });

    if (!patient) {
      return NextResponse.json({ error: "Record not found" }, { status: 404 });
    }

    // Only allow cancellation by patients themselves
    if (status !== "Cancelled") {
      return NextResponse.json(
        { error: "Patients can only cancel their own check-ins" },
        { status: 403 }
      );
    }

    patient.status = status;
    await patient.save();

    return NextResponse.json({ message: "Status updated", patient });
  } catch (error) {
    console.error("Status update error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
