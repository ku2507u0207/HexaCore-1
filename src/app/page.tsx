"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Activity,
  Clock,
  Shield,
  ChevronRight,
  Stethoscope,
  Brain,
  Users,
  ArrowRight,
  CheckCircle,
  Star,
} from "lucide-react";

const STATS = [
  { value: "2.4k+", label: "Patients Served" },
  { value: "94%", label: "Satisfaction Rate" },
  { value: "18min", label: "Avg Wait Saved" },
  { value: "24/7", label: "Always Available" },
];

const FEATURES = [
  {
    icon: Brain,
    title: "AI Severity Assessment",
    desc: "Rule-based intelligence triages your symptoms instantly, ensuring the most critical cases are seen first.",
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    icon: Clock,
    title: "Real-Time Queue Tracking",
    desc: "Watch your position update live. Know exactly when it's your turn with accurate wait time estimates.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    desc: "Your health data is protected with JWT authentication and encrypted storage.",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
];

const TESTIMONIALS = [
  { name: "Sarah M.", role: "Patient", text: "Waited 40 minutes less than usual. The AI assessment was spot-on!", stars: 5 },
  { name: "Dr. Patel", role: "Cardiologist", text: "MediQueue has transformed how we manage patient flow in our department.", stars: 5 },
  { name: "James K.", role: "Patient", text: "Knowing my exact queue position removed all the anxiety of waiting.", stars: 4 },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-mesh overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-teal-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center shadow">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900" style={{ fontFamily: "Sora, sans-serif" }}>
              Medi<span className="text-teal-600">Queue</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-semibold text-gray-600 hover:text-teal-600 transition-colors px-4 py-2 rounded-lg hover:bg-teal-50"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="btn-primary text-sm py-2 px-5"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center space-y-6">
          <div
            className={`inline-flex items-center gap-2 bg-teal-50 border border-teal-200 rounded-full px-4 py-1.5 text-sm font-medium text-teal-700 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            AI-Powered Healthcare Queue Management
          </div>

          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Skip the Wait,{" "}
            <span className="text-gradient block sm:inline">
              Start Your Care
            </span>{" "}
            Journey
          </h1>

          <p
            className={`text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            MediQueue uses intelligent triage to prioritize patient care,
            reduce waiting times, and give you real-time visibility into your
            hospital queue status.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Link href="/register" className="btn-primary flex items-center gap-2 text-base w-full sm:w-auto justify-center">
              <Stethoscope className="w-5 h-5" />
              Start to Heal
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/register" className="btn-secondary flex items-center gap-2 text-base w-full sm:w-auto justify-center">
              Create Account
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Trust badges */}
          <div
            className={`flex items-center justify-center gap-6 pt-6 transition-all duration-700 delay-400 ${mounted ? "opacity-100" : "opacity-0"}`}
          >
            {["HIPAA Compliant", "256-bit Encrypted", "99.9% Uptime"].map((badge) => (
              <div key={badge} className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                <CheckCircle className="w-3.5 h-3.5 text-teal-500" />
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard preview mockup */}
        <div
          className={`mt-16 relative transition-all duration-1000 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-teal-50/30 rounded-3xl pointer-events-none z-10" />
          <div className="bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden">
            {/* Mock browser bar */}
            <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-gray-400 border border-gray-200">
                mediqueue.health/dashboard
              </div>
            </div>
            {/* Mock dashboard */}
            <div className="p-6 bg-gradient-to-br from-teal-50/50 to-emerald-50/30">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Queue Position", value: "#3", icon: "🎯", color: "teal" },
                  { label: "Est. Wait Time", value: "18 min", icon: "⏱️", color: "emerald" },
                  { label: "Severity Score", value: "21/30", icon: "🧠", color: "cyan" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="text-xl font-bold text-gray-800">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-gray-700">Live Queue</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">● Live</span>
                </div>
                <div className="space-y-2">
                  {["High", "High", "Moderate", "Moderate", "Low"].map((sev, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 p-2 rounded-lg ${i === 2 ? "bg-teal-50 border border-teal-200" : "bg-gray-50"}`}
                    >
                      <div className="w-6 h-6 rounded-full bg-gray-200 text-xs flex items-center justify-center font-bold text-gray-600">
                        {i + 1}
                      </div>
                      <div className="flex-1 h-2 bg-gray-200 rounded-full" />
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          sev === "High"
                            ? "bg-red-100 text-red-600"
                            : sev === "Moderate"
                            ? "bg-amber-100 text-amber-600"
                            : "bg-green-100 text-green-600"
                        }`}
                      >
                        {sev}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-r from-teal-600 to-emerald-600">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label} className="text-white">
              <div className="text-4xl font-extrabold mb-1" style={{ fontFamily: "Sora, sans-serif" }}>{s.value}</div>
              <div className="text-teal-100 text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Sora, sans-serif" }}>
            Why Choose MediQueue?
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Built for modern healthcare — fast, intelligent, and always putting patients first.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-8">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="page-card hover:shadow-md transition-shadow group"
            >
              <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2" style={{ fontFamily: "Sora, sans-serif" }}>{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 sm:px-6 bg-teal-50/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Sora, sans-serif" }}>
              How It Works
            </h2>
          </div>
          <div className="grid sm:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Register", desc: "Create your secure patient account in seconds.", icon: Users },
              { step: "02", title: "Check In", desc: "Fill out your symptoms and choose your department.", icon: Stethoscope },
              { step: "03", title: "AI Triage", desc: "Our AI assesses severity and places you in the queue.", icon: Brain },
              { step: "04", title: "Track Live", desc: "Watch your position in real-time until your turn.", icon: Activity },
            ].map((item, i) => (
              <div key={item.step} className="relative text-center">
                {i < 3 && (
                  <div className="hidden sm:block absolute top-8 left-[60%] w-full h-px border-t-2 border-dashed border-teal-300" />
                )}
                <div className="w-16 h-16 bg-white rounded-2xl shadow-md border border-teal-100 flex items-center justify-center mx-auto mb-4 relative z-10">
                  <item.icon className="w-7 h-7 text-teal-600" />
                </div>
                <div className="text-xs font-bold text-teal-400 mb-1 mono">{item.step}</div>
                <div className="font-bold text-gray-900 mb-1">{item.title}</div>
                <div className="text-sm text-gray-500">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Sora, sans-serif" }}>
            Loved by Patients & Doctors
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="page-card">
              <div className="flex mb-3">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">"{t.text}"</p>
              <div>
                <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                <div className="text-xs text-gray-400">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center bg-gradient-to-br from-teal-600 to-emerald-600 rounded-3xl p-12 shadow-2xl">
          <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "Sora, sans-serif" }}>
            Ready to transform your care experience?
          </h2>
          <p className="text-teal-100 mb-8 text-lg">
            Join thousands of patients already using MediQueue.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-white text-teal-700 font-bold px-8 py-3 rounded-xl hover:bg-teal-50 transition-colors shadow-lg"
            >
              Create Free Account
            </Link>
            <Link
              href="/login"
              className="bg-teal-700/50 text-white font-bold px-8 py-3 rounded-xl border border-teal-400/50 hover:bg-teal-700/70 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Activity className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-600">MediQueue</span>
          </div>
          <p className="text-xs text-gray-400">© 2024 MediQueue. Built for better healthcare.</p>
        </div>
      </footer>
    </div>
  );
}
