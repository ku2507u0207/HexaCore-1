import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import OTP from "@/models/OTP";
import { signToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, password, confirmPassword } = body;

    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }
    if (password !== confirmPassword) {
      return NextResponse.json({ error: "Passwords do not match" }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
    }

    // Check OTP was verified for this email
    const otpRecord = await OTP.findOne({
      email: email.toLowerCase(),
      verified: true,
    });

    if (!otpRecord) {
      return NextResponse.json(
        { error: "Email not verified. Please verify your email with OTP first." },
        { status: 403 }
      );
    }

    // Check OTP hasn't expired
    if (new Date() > otpRecord.expiresAt) {
      return NextResponse.json(
        { error: "OTP session expired. Please verify your email again." },
        { status: 403 }
      );
    }

    // Check email not already taken
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    // Create user
    const user = await User.create({ name, email, password });

    // Clean up OTP record
    await OTP.deleteMany({ email: email.toLowerCase() });

    // Sign JWT and set cookie
    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      name: user.name,
    });

    const response = NextResponse.json(
      {
        message: "Account created successfully",
        user: { id: user._id, name: user.name, email: user.email },
      },
      { status: 201 }
    );

    response.cookies.set("mediqueue_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error: unknown) {
    console.error("Register error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
