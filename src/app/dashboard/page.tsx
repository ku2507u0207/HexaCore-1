"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ClipboardList,
  Loader2,
  CheckCircle2,
  User,
  Mail,
  Phone,
  Calendar,
  Building2,
  Brain,
  FileText,
  ChevronDown,
  Sparkles,
} from "lucide-react";

const DEPARTMENTS = [
  "Emergency", "Cardiology", "Neurology", "Surgery", "Orthopedics",
  "Gastroenterology", "Pulmonology", "Pediatrics", "Gynecology",
  "Dermatology", "General Medicine", "Ophthalmology", "ENT",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  dob: string;
  department: string;
  symptoms: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", dob: "",
    department: "", symptoms: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [result, setResult] = useState<{
    severity: string; score: number; confidence: number;
    reasoning: string[]; queueNumber: number; estimatedWait: number; assignedDoctor: string;
  } | null>(null);

  function validate(): boolean {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) errs.email = "Valid email required";
    if (!form.phone.trim() || form.phone.length < 7) errs.phone = "Valid phone number required";
    if (!form.dob) errs.dob = "Date of birth is required";
    if (!form.department) errs.department = "Please select a department";
    if (!form.symptoms.trim() || form.symptoms.length < 10) errs.symptoms = "Please describe your symptoms (min 10 chars)";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/patient/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrors({ general: data.error || "Check-in failed" });
        return;
      }

      setResult(data.patient);
      setSuccess(true);
    } catch {
      setErrors({ general: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  if (success && result) {
    const severityColors: Record<string, string> = {
      High: "text-red-600 bg-red-50 border-red-200",
      Moderate: "text-amber-600 bg-amber-50 border-amber-200",
      Low: "text-emerald-600 bg-emerald-50 border-emerald-200",
    };
    const severityEmoji: Record<string, string> = {
      High: "🔴", Moderate: "🟡", Low: "🟢",
    };

    return (
      <div className="space-y-6 animate-fade-in">
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "Sora, sans-serif" }}>
            Check-In Successful!
          </h1>
          <p className="text-gray-500">Our AI has assessed your condition. Here are your results.</p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="page-card text-center">
            <div className="text-3xl font-bold text-teal-600 mb-1">#{result.queueNumber}</div>
            <div className="text-sm text-gray-500">Queue Position</div>
          </div>
          <div className="page-card text-center">
            <div className="text-3xl font-bold text-teal-600 mb-1">{result.estimatedWait}m</div>
            <div className="text-sm text-gray-500">Est. Wait Time</div>
          </div>
          <div className="page-card text-center">
            <div className="text-3xl font-bold text-teal-600 mb-1">
              {result.score}<span className="text-lg text-gray-400">/30</span>
            </div>
            <div className="text-sm text-gray-500">AI Score</div>
          </div>
        </div>

        {/* AI Assessment */}
        <div className="page-card">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "Sora, sans-serif" }}>
            <Brain className="w-5 h-5 text-teal-600" />
            AI Assessment Result
          </h3>

          <div className="flex flex-wrap gap-3 mb-5">
            <span className={`px-4 py-2 rounded-xl border text-sm font-bold flex items-center gap-2 ${severityColors[result.severity]}`}>
              {severityEmoji[result.severity]} Severity: {result.severity}
            </span>
            <span className="px-4 py-2 rounded-xl border border-teal-200 bg-teal-50 text-teal-700 text-sm font-bold">
              🎯 Confidence: {result.confidence}%
            </span>
          </div>

          {/* Score bar */}
          <div className="mb-5">
            <div className="flex justify-between text-xs text-gray-500 mb-1.5">
              <span>AI Severity Score</span>
              <span className="font-bold text-teal-600">{result.score} / 30</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-700 ${
                  result.severity === "High" ? "bg-red-500" :
                  result.severity === "Moderate" ? "bg-amber-500" : "bg-emerald-500"
                }`}
                style={{ width: `${(result.score / 30) * 100}%` }}
              />
            </div>
          </div>

          {/* Reasoning */}
          <div className="mb-5">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">How AI decided this:</p>
            <div className="space-y-2">
              {result.reasoning.map((r, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-gray-600 bg-gray-50 rounded-xl px-3 py-2.5">
                  <div className="w-5 h-5 bg-teal-100 text-teal-600 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  {r}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600">
            <strong className="text-gray-800">👨‍⚕️ Assigned Doctor:</strong> {result.assignedDoctor}
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={() => router.push("/dashboard/status")} className="btn-primary flex-1">
            Track Live Queue
          </button>
          <button
            onClick={() => {
              setSuccess(false);
              setResult(null);
              setForm({ name: "", email: "", phone: "", dob: "", department: "", symptoms: "" });
            }}
            className="btn-secondary flex-1"
          >
            New Check-In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2" style={{ fontFamily: "Sora, sans-serif" }}>
          <ClipboardList className="w-6 h-6 text-teal-600" />
          Patient Check-In
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Describe your symptoms and our AI will automatically assess your condition
        </p>
      </div>

      {/* AI notice banner */}
      <div className="flex items-center gap-3 bg-teal-50 border border-teal-200 rounded-xl px-4 py-3">
        <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-4 h-4 text-teal-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-teal-800">AI-Powered Triage</p>
          <p className="text-xs text-teal-600">
            No need to self-diagnose — just describe how you feel and our AI will determine your severity level automatically.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {errors.general && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
            {errors.general}
          </div>
        )}

        {/* Personal Info */}
        <div className="page-card space-y-4">
          <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wider text-teal-600">
            Personal Information
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label-text flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-gray-400" /> Full Name
              </label>
              <input
                type="text"
                className={`input-field ${errors.name ? "border-red-300" : ""}`}
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="label-text flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-gray-400" /> Email Address
              </label>
              <input
                type="email"
                className={`input-field ${errors.email ? "border-red-300" : ""}`}
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="label-text flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-gray-400" /> Phone Number
              </label>
              <input
                type="tel"
                className={`input-field ${errors.phone ? "border-red-300" : ""}`}
                placeholder="+1 234 567 8900"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="label-text flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-gray-400" /> Date of Birth
              </label>
              <input
                type="date"
                className={`input-field ${errors.dob ? "border-red-300" : ""}`}
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
                max={new Date().toISOString().split("T")[0]}
              />
              {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob}</p>}
            </div>
          </div>
        </div>

        {/* Medical Info */}
        <div className="page-card space-y-5">
          <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wider text-teal-600">
            Medical Information
          </h2>

          {/* Department */}
          <div>
            <label className="label-text flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-gray-400" /> Department
            </label>
            <div className="relative">
              <select
                className={`input-field appearance-none pr-10 ${errors.department ? "border-red-300" : ""}`}
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
              >
                <option value="">Select department…</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
          </div>

          {/* Symptoms — AI will determine severity from this */}
          <div>
            <label className="label-text flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-gray-400" /> Describe Your Symptoms
            </label>
            <textarea
              className={`input-field min-h-[140px] resize-y ${errors.symptoms ? "border-red-300" : ""}`}
              placeholder="Describe exactly how you feel… e.g. 'I have had a high fever for 3 days, severe headache, and difficulty breathing'"
              value={form.symptoms}
              onChange={(e) => setForm({ ...form, symptoms: e.target.value })}
            />
            <div className="flex items-center justify-between mt-1.5">
              {errors.symptoms ? (
                <p className="text-red-500 text-xs">{errors.symptoms}</p>
              ) : (
                <p className="text-gray-400 text-xs">
                  💡 The more detail you give, the more accurate the AI assessment
                </p>
              )}
              <span className={`text-xs font-medium ${form.symptoms.length < 10 ? "text-gray-400" : "text-teal-600"}`}>
                {form.symptoms.length} chars
              </span>
            </div>
          </div>

          {/* AI will decide box */}
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
            <Brain className="w-5 h-5 text-teal-500 flex-shrink-0" />
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Severity is determined automatically.</span>{" "}
              Our AI analyses your symptoms and department to classify your condition as Low, Moderate, or High priority.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              AI is analysing your symptoms…
            </>
          ) : (
            <>
              <Brain className="w-5 h-5" />
              Submit & Get AI Assessment
            </>
          )}
        </button>
      </form>
    </div>
  );
}
