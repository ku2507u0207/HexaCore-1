"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity, Eye, EyeOff, Loader2, CheckCircle2,
  Mail, ArrowLeft, RefreshCw, ShieldCheck,
} from "lucide-react";

type Step = "form" | "otp" | "done";

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("form");
  const [form, setForm] = useState<FormData>({ name: "", email: "", password: "", confirmPassword: "" });
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // ── Step 1: validate form and send OTP ──────────────────────────
  function validateForm(): boolean {
    const errs: Record<string, string> = {};
    if (!form.name.trim() || form.name.length < 2) errs.name = "Full name must be at least 2 characters";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) errs.email = "Enter a valid email address";
    if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSendOTP(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    setErrors({});
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, name: form.name }),
      });
      const data = await res.json();
      if (!res.ok) { setErrors({ general: data.error }); return; }
      setStep("otp");
      startResendTimer();
    } catch {
      setErrors({ general: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  // ── Resend timer ─────────────────────────────────────────────────
  function startResendTimer() {
    setResendTimer(60);
    const interval = setInterval(() => {
      setResendTimer((t) => {
        if (t <= 1) { clearInterval(interval); return 0; }
        return t - 1;
      });
    }, 1000);
  }

  async function handleResendOTP() {
    setResendLoading(true);
    setErrors({});
    setOtp(["", "", "", "", "", ""]);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, name: form.name }),
      });
      const data = await res.json();
      if (!res.ok) { setErrors({ otp: data.error }); return; }
      startResendTimer();
    } catch {
      setErrors({ otp: "Failed to resend. Please try again." });
    } finally {
      setResendLoading(false);
    }
  }

  // ── OTP input box handler ─────────────────────────────────────────
  function handleOtpChange(index: number, value: string) {
    if (!/^\d*$/.test(value)) return; // digits only
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // one digit per box
    setOtp(newOtp);
    // Auto-focus next
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
  }

  function handleOtpKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      prev?.focus();
    }
  }

  function handleOtpPaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newOtp = [...otp];
    pasted.split("").forEach((char, i) => { newOtp[i] = char; });
    setOtp(newOtp);
    const nextEmpty = newOtp.findIndex((v) => !v);
    const focusIndex = nextEmpty === -1 ? 5 : nextEmpty;
    document.getElementById(`otp-${focusIndex}`)?.focus();
  }

  // ── Step 2: verify OTP then register ─────────────────────────────
  async function handleVerifyAndRegister(e: React.FormEvent) {
    e.preventDefault();
    const otpString = otp.join("");
    if (otpString.length !== 6) {
      setErrors({ otp: "Please enter the complete 6-digit code" });
      return;
    }
    setLoading(true);
    setErrors({});

    try {
      // Verify OTP
      const verifyRes = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, otp: otpString }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyRes.ok) { setErrors({ otp: verifyData.error }); return; }

      // Register account
      const regRes = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const regData = await regRes.json();
      if (!regRes.ok) { setErrors({ otp: regData.error }); return; }

      setStep("done");
      setTimeout(() => router.push("/dashboard"), 2000);
    } catch {
      setErrors({ otp: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  // ── Password strength ─────────────────────────────────────────────
  const pwLen = form.password.length;
  const pwStrength = pwLen === 0 ? 0 : pwLen < 6 ? 1 : pwLen < 10 ? 2 : 3;
  const pwColors = ["bg-gray-200", "bg-red-400", "bg-amber-400", "bg-emerald-400"];
  const pwLabels = ["", "Weak", "Good", "Strong"];

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Sora, sans-serif" }}>
              Medi<span className="text-teal-600">Queue</span>
            </span>
          </Link>

          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 mb-4">
            {["Details", "Verify Email", "Done"].map((label, i) => {
              const stepIndex = step === "form" ? 0 : step === "otp" ? 1 : 2;
              const isActive = i === stepIndex;
              const isDone = i < stepIndex;
              return (
                <div key={label} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isDone ? "bg-teal-500 text-white" :
                      isActive ? "bg-teal-600 text-white ring-4 ring-teal-100" :
                      "bg-gray-200 text-gray-400"
                    }`}>
                      {isDone ? "✓" : i + 1}
                    </div>
                    <span className={`text-xs font-medium ${isActive ? "text-teal-600" : "text-gray-400"}`}>
                      {label}
                    </span>
                  </div>
                  {i < 2 && <div className={`w-8 h-px mb-4 ${i < stepIndex ? "bg-teal-400" : "bg-gray-200"}`} />}
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-8 shadow-xl">

          {/* ── STEP: DONE ── */}
          {step === "done" && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "Sora, sans-serif" }}>
                You're verified! 🎉
              </h2>
              <p className="text-gray-500 text-sm mb-1">Account created successfully.</p>
              <p className="text-gray-400 text-sm">Redirecting to your dashboard…</p>
            </div>
          )}

          {/* ── STEP: OTP ── */}
          {step === "otp" && (
            <form onSubmit={handleVerifyAndRegister} className="space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 bg-teal-50 border-2 border-teal-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-7 h-7 text-teal-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-1" style={{ fontFamily: "Sora, sans-serif" }}>
                  Check your email
                </h2>
                <p className="text-gray-500 text-sm">
                  We sent a 6-digit code to
                </p>
                <p className="text-teal-600 font-semibold text-sm">{form.email}</p>
              </div>

              {errors.otp && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl text-center">
                  {errors.otp}
                </div>
              )}

              {/* OTP boxes */}
              <div>
                <div className="flex gap-2.5 justify-center" onPaste={handleOtpPaste}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className={`w-12 h-14 text-center text-2xl font-bold rounded-xl border-2 outline-none transition-all duration-200
                        ${digit ? "border-teal-500 bg-teal-50 text-teal-700" : "border-gray-200 bg-white text-gray-800"}
                        focus:border-teal-500 focus:ring-2 focus:ring-teal-100`}
                    />
                  ))}
                </div>
                <p className="text-center text-xs text-gray-400 mt-3">
                  💡 You can paste the code directly
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || otp.join("").length !== 6}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Verifying…</>
                ) : (
                  <><ShieldCheck className="w-4 h-4" /> Verify & Create Account</>
                )}
              </button>

              {/* Resend */}
              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={() => { setStep("form"); setErrors({}); }}
                  className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Change email
                </button>
                {resendTimer > 0 ? (
                  <span className="text-gray-400">Resend in {resendTimer}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    disabled={resendLoading}
                    className="flex items-center gap-1.5 text-teal-600 hover:text-teal-700 font-medium"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${resendLoading ? "animate-spin" : ""}`} />
                    Resend code
                  </button>
                )}
              </div>
            </form>
          )}

          {/* ── STEP: FORM ── */}
          {step === "form" && (
            <form onSubmit={handleSendOTP} className="space-y-5">
              <div className="text-center mb-2">
                <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "Sora, sans-serif" }}>
                  Create your account
                </h2>
                <p className="text-gray-500 text-sm mt-1">We'll verify your email with a one-time code</p>
              </div>

              {errors.general && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                  {errors.general}
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="label-text">Full Name</label>
                <input
                  type="text"
                  className={`input-field ${errors.name ? "border-red-300" : ""}`}
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  autoComplete="name"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="label-text">Email Address</label>
                <input
                  type="email"
                  className={`input-field ${errors.email ? "border-red-300" : ""}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  autoComplete="email"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="label-text">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`input-field pr-11 ${errors.password ? "border-red-300" : ""}`}
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    autoComplete="new-password"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {form.password && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex gap-1 flex-1">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= pwStrength ? pwColors[pwStrength] : "bg-gray-200"}`} />
                      ))}
                    </div>
                    <span className={`text-xs font-medium ${pwStrength === 1 ? "text-red-500" : pwStrength === 2 ? "text-amber-500" : "text-emerald-500"}`}>
                      {pwLabels[pwStrength]}
                    </span>
                  </div>
                )}
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="label-text">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    className={`input-field pr-11 ${errors.confirmPassword ? "border-red-300" : ""}`}
                    placeholder="Repeat your password"
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    autoComplete="new-password"
                  />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Sending OTP…</>
                ) : (
                  <><Mail className="w-4 h-4" /> Send Verification Code</>
                )}
              </button>

              <p className="text-center text-sm text-gray-500">
                Already have an account?{" "}
                <Link href="/login" className="text-teal-600 font-semibold hover:text-teal-700">Sign in</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
