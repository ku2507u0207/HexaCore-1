"use client";
import { useState } from "react";
import { Brain, Zap, ChevronDown, BarChart3, AlertTriangle, CheckCircle, Clock, TrendingUp, Info } from "lucide-react";
import { assessSeverity } from "@/lib/aiAssessment";

const DEPARTMENTS = [
  "Emergency", "Cardiology", "Neurology", "Surgery", "Orthopedics",
  "Gastroenterology", "Pulmonology", "Pediatrics", "Gynecology",
  "Dermatology", "General Medicine", "Ophthalmology", "ENT",
];

const SYMPTOM_EXAMPLES = [
  "chest pain radiating to my left arm, difficulty breathing",
  "high fever for 3 days, severe headache, stiff neck",
  "mild cough and runny nose, slight sore throat",
  "severe abdominal pain, nausea, vomiting",
  "dizziness, moderate headache, blurred vision",
];

const SEVERITY_COLORS = {
  High: {
    bg: "bg-red-50", border: "border-red-200", text: "text-red-700",
    badge: "bg-red-100 text-red-700 border-red-200", icon: AlertTriangle, bar: "bg-red-500",
  },
  Moderate: {
    bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700",
    badge: "bg-amber-100 text-amber-700 border-amber-200", icon: TrendingUp, bar: "bg-amber-500",
  },
  Low: {
    bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700",
    badge: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle, bar: "bg-emerald-500",
  },
};

export default function AssistantPage() {
  const [form, setForm] = useState({ symptoms: "", department: "General Medicine" });
  const [result, setResult] = useState<ReturnType<typeof assessSeverity> | null>(null);
  const [loading, setLoading] = useState(false);

  function runAssessment() {
    if (!form.symptoms.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const assessment = assessSeverity(form.symptoms, form.department);
      setResult(assessment);
      setLoading(false);
    }, 800);
  }

  const cfg = result ? SEVERITY_COLORS[result.severity] : null;
  const SeverityIcon = cfg?.icon ?? Info;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2" style={{ fontFamily: "Sora, sans-serif" }}>
          <Brain className="w-6 h-6 text-teal-600" />
          AI Assistant
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Test the AI triage engine — describe symptoms and see how severity is determined automatically
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="page-card space-y-5">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            Symptom Input
          </h2>

          {/* Department */}
          <div>
            <label className="label-text">Department</label>
            <div className="relative">
              <select
                className="input-field appearance-none pr-10"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
              >
                {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Symptoms */}
          <div>
            <label className="label-text">Describe Symptoms</label>
            <textarea
              className="input-field min-h-[140px] resize-none"
              placeholder="Describe symptoms in detail… e.g. 'high fever for 3 days, chest pain, difficulty breathing'"
              value={form.symptoms}
              onChange={(e) => setForm({ ...form, symptoms: e.target.value })}
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SYMPTOM_EXAMPLES.slice(0, 3).map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setForm({ ...form, symptoms: ex })}
                  className="text-xs bg-teal-50 text-teal-600 border border-teal-200 rounded-lg px-2.5 py-1 hover:bg-teal-100 transition-colors"
                >
                  {ex.length > 38 ? ex.slice(0, 38) + "…" : ex}
                </button>
              ))}
            </div>
          </div>

          {/* AI note */}
          <div className="flex items-start gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
            <Brain className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Fully automatic. </span>
              No severity selection needed — the AI reads your symptoms and decides Low, Moderate, or High.
            </p>
          </div>

          <button
            onClick={runAssessment}
            disabled={loading || !form.symptoms.trim()}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Analysing symptoms…
              </>
            ) : (
              <>
                <Brain className="w-4 h-4" />
                Run AI Assessment
              </>
            )}
          </button>
        </div>

        {/* Result */}
        <div className={`page-card transition-all duration-500 ${result ? "" : "flex items-center justify-center min-h-[300px]"}`}>
          {!result ? (
            <div className="text-center text-gray-400 py-8">
              <Brain className="w-16 h-16 mx-auto mb-4 text-gray-200" />
              <p className="font-medium text-gray-500">Results will appear here</p>
              <p className="text-sm mt-1">Enter symptoms and click &quot;Run AI Assessment&quot;</p>
            </div>
          ) : (
            <div className="space-y-5 animate-fade-in">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-teal-600" />
                  AI Result
                </h2>
                <span className={`px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 ${cfg!.badge}`}>
                  <SeverityIcon className="w-3.5 h-3.5" />
                  {result.severity} Priority
                </span>
              </div>

              {/* Score */}
              <div className={`${cfg!.bg} ${cfg!.border} border rounded-xl p-5`}>
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <div className={`text-4xl font-extrabold ${cfg!.text}`} style={{ fontFamily: "Sora, sans-serif" }}>
                      {result.score}<span className="text-xl font-normal text-gray-400">/30</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">AI Severity Score</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${cfg!.text}`}>{result.confidence}%</div>
                    <div className="text-xs text-gray-500">Confidence</div>
                  </div>
                </div>
                <div className="w-full bg-white/60 rounded-full h-2.5">
                  <div className={`h-2.5 rounded-full ${cfg!.bar} transition-all duration-700`} style={{ width: `${(result.score / 30) * 100}%` }} />
                </div>
              </div>

              {/* Wait */}
              <div className="flex items-center gap-3 bg-teal-50 border border-teal-200 rounded-xl p-4">
                <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-800">Estimated Wait Time</div>
                  <div className="text-teal-600 font-bold text-lg">{result.estimatedWait} minutes</div>
                </div>
              </div>

              {/* Reasoning */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-gray-400" />
                  How the AI decided this
                </h3>
                <div className="space-y-2">
                  {result.reasoning.map((r, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                      <div className="w-5 h-5 bg-teal-100 text-teal-600 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      {r}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700">
                  Preliminary AI assessment only. Always consult a qualified healthcare professional.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* How it works */}
      <div className="page-card">
        <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "Sora, sans-serif" }}>
          <Brain className="w-5 h-5 text-teal-600" />
          How the AI Works (No User Input Needed)
        </h2>
        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          {[
            { title: "Step 1: Symptom Analysis (0–18 pts)", desc: "Scans 60+ medical keywords across 3 urgency tiers. Critical terms like 'chest pain' or 'seizure' score much higher than mild terms like 'runny nose'." },
            { title: "Step 2: Detail Depth Bonus (0–6 pts)", desc: "More detailed symptom descriptions unlock additional points. A thorough description helps the AI make a more accurate assessment." },
            { title: "Step 3: Department Weight (0–6 pts)", desc: "Emergency and Cardiology departments carry higher urgency weights than routine departments like Dermatology." },
          ].map((step) => (
            <div key={step.title} className="bg-gray-50 rounded-xl p-4">
              <div className="font-semibold text-gray-800 mb-1.5 text-xs">{step.title}</div>
              <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
