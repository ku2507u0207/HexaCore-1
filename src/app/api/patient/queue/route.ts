import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Patient from "@/models/Patient";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    // Get all waiting patients sorted by priority (High first) then by createdAt
    const queue = await Patient.find({ status: "Waiting" })
      .sort({ priority: 1, createdAt: 1 })
      .select("name department severity score estimatedWait queueNumber assignedDoctor createdAt priority userId")
      .lean();

    // Find current user's latest active check-in
    const myPatient = await Patient.findOne({
      userId: user.userId,
      status: "Waiting",
    })
      .sort({ createdAt: -1 })
      .lean();

    let myPosition = null;
    if (myPatient) {
      myPosition = queue.findIndex(
        (p) => p._id.toString() === myPatient._id.toString()
      ) + 1;
    }

    return NextResponse.json({
      queue,
      myPatient,
      myPosition,
      totalWaiting: queue.length,
    });
  } catch (error) {
    console.error("Queue error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
