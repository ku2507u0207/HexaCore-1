import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import OTP from "@/models/OTP";
import User from "@/models/User";
import { sendOTPEmail, generateOTP } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { email, name } = body;

    if (!email || !email.match(/^\S+@\S+\.\S+$/)) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    }

    // Check if email already registered
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    // Delete any existing OTPs for this email
    await OTP.deleteMany({ email: email.toLowerCase() });

    // Generate new OTP
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Save to DB
    await OTP.create({
      email: email.toLowerCase(),
      otp,
      expiresAt,
      verified: false,
    });

    // Send email
    await sendOTPEmail(email, otp, name);

    return NextResponse.json({
      message: "OTP sent successfully. Check your email.",
    });
  } catch (error: unknown) {
    console.error("Send OTP error:", error);
    const message = error instanceof Error ? error.message : "Failed to send OTP";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
