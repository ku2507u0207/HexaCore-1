import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Patient from "@/models/Patient";
import { getUserFromRequest } from "@/lib/auth";
import { assessSeverity } from "@/lib/aiAssessment";

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();
    const { name, email, phone, dob, department, symptoms } = body;

    // Validate — no severity field needed anymore
    if (!name || !email || !phone || !dob || !department || !symptoms) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // AI determines severity purely from symptoms + department
    const assessment = assessSeverity(symptoms, department);

    // Assign queue number
    const waitingCount = await Patient.countDocuments({ status: "Waiting" });
    const queueNumber = waitingCount + 1;

    const patient = await Patient.create({
      userId: user.userId,
      name,
      email,
      phone,
      dob: new Date(dob),
      department,
      symptoms,
      severity: assessment.severity,
      score: assessment.score,
      confidence: assessment.confidence,
      reasoning: assessment.reasoning,
      estimatedWait: assessment.estimatedWait,
      priority: assessment.priority,
      queueNumber,
      status: "Waiting",
    });

    return NextResponse.json(
      {
        message: "Check-in successful",
        patient: {
          id: patient._id,
          name: patient.name,
          department: patient.department,
          severity: patient.severity,
          score: patient.score,
          confidence: patient.confidence,
          reasoning: patient.reasoning,
          estimatedWait: patient.estimatedWait,
          queueNumber: patient.queueNumber,
          assignedDoctor: patient.assignedDoctor,
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Checkin error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
