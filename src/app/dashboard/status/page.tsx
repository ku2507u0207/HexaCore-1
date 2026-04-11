"use client";
import {
  Radio,
  RefreshCw,
  Clock,
  User,
  Building2,
  Stethoscope,
  TrendingUp,
  Users,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useQueue } from "@/hooks/useQueue";
import { PageLoader } from "@/components/ui/Spinner";
import { StatCard } from "@/components/ui/StatCard";
import { useState } from "react";

const SEVERITY_CONFIG = {
  High: {
    badge: "bg-red-100 text-red-700 border-red-200",
    dot: "bg-red-500",
    bar: "bg-red-400",
  },
  Moderate: {
    badge: "bg-amber-100 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
    bar: "bg-amber-400",
  },
  Low: {
    badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    bar: "bg-emerald-400",
  },
};

export default function StatusPage() {
  const { data, loading, refreshing, error, lastUpdated, refresh, cancelCheckin } = useQueue(30000);
  const [cancelling, setCancelling] = useState(false);
  const [cancelConfirm, setCancelConfirm] = useState(false);

  async function handleCancel() {
    if (!data?.myPatient) return;
    setCancelling(true);
    const ok = await cancelCheckin(data.myPatient._id);
    setCancelling(false);
    setCancelConfirm(false);
    if (!ok) alert("Failed to cancel. Please try again.");
  }

  if (loading) return <PageLoader message="Loading live queue…" />;

  const highCount = data?.queue.filter((p) => p.severity === "High").length ?? 0;
  const avgWait = data?.queue.length
    ? Math.round(data.queue.reduce((a, p) => a + p.estimatedWait, 0) / data.queue.length)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2" style={{ fontFamily: "Sora, sans-serif" }}>
            <Radio className="w-6 h-6 text-teal-600" />
            Live Queue Status
          </h1>
          <div className="flex items-center gap-2 mt-1">
            {error ? (
              <div className="flex items-center gap-1.5 text-xs text-red-500">
                <WifiOff className="w-3.5 h-3.5" /> Connection error
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <Wifi className="w-3.5 h-3.5 text-emerald-500" />
                {lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString()}` : "Connecting…"}
              </div>
            )}
            <span className="text-xs text-gray-300">•</span>
            <span className="text-xs text-gray-400">Auto-refreshes every 30s</span>
          </div>
        </div>
        <button
          onClick={refresh}
          disabled={refreshing}
          className="flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 px-4 py-2 rounded-xl transition-colors disabled:opacity-60"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
          {refreshing ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      {/* My Status Hero */}
      {data?.myPatient ? (
        <div className="bg-gradient-to-br from-teal-600 to-emerald-600 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-white/5" />
          <div className="relative">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-white pulse-ring" />
                <span className="text-teal-100 text-sm font-medium">Your Active Check-In</span>
              </div>
              {!cancelConfirm ? (
                <button
                  onClick={() => setCancelConfirm(true)}
                  className="text-xs text-teal-200 hover:text-white flex items-center gap-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <XCircle className="w-3.5 h-3.5" /> Cancel visit
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-teal-100">Are you sure?</span>
                  <button
                    onClick={handleCancel}
                    disabled={cancelling}
                    className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg transition-colors disabled:opacity-60"
                  >
                    {cancelling ? "…" : "Yes, cancel"}
                  </button>
                  <button
                    onClick={() => setCancelConfirm(false)}
                    className="text-xs bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Keep it
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {[
                { label: "Queue Position", value: `#${data.myPosition ?? "—"}`, emoji: "🎯" },
                { label: "Est. Wait", value: `${data.myPatient.estimatedWait}m`, emoji: "⏱️" },
                { label: "Severity", value: data.myPatient.severity, emoji: "⚡" },
                { label: "AI Score", value: `${data.myPatient.score}/30`, emoji: "🧠" },
              ].map((s) => (
                <div key={s.label} className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-xl mb-1">{s.emoji}</div>
                  <div className="text-xl font-bold leading-none">{s.value}</div>
                  <div className="text-teal-100 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
                <Stethoscope className="w-5 h-5 text-teal-200 flex-shrink-0" />
                <div>
                  <div className="text-teal-100 text-xs">Assigned Doctor</div>
                  <div className="text-white font-semibold text-sm">{data.myPatient.assignedDoctor}</div>
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
                <Building2 className="w-5 h-5 text-teal-200 flex-shrink-0" />
                <div>
                  <div className="text-teal-100 text-xs">Department</div>
                  <div className="text-white font-semibold text-sm">{data.myPatient.department}</div>
                </div>
              </div>
            </div>

            {data.myPosition && data.totalWaiting > 0 && (
              <div className="mt-4">
                <div className="flex justify-between text-xs text-teal-200 mb-1.5">
                  <span>Queue progress</span>
                  <span>{data.myPosition} of {data.totalWaiting} patients</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div
                    className="h-2 bg-white rounded-full transition-all duration-700"
                    style={{ width: `${Math.max(8, 100 - ((data.myPosition - 1) / data.totalWaiting) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="page-card flex flex-col items-center text-center py-12 gap-4">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-gray-300" />
          </div>
          <div>
            <h3 className="font-bold text-gray-700 mb-1">Not Checked In</h3>
            <p className="text-gray-400 text-sm max-w-xs">
              You don't have an active queue entry. Complete a check-in to see your live status.
            </p>
          </div>
          <a href="/dashboard" className="btn-primary text-sm py-2.5 px-6">
            Check In Now
          </a>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard icon={Users} label="Total Waiting" value={data?.totalWaiting ?? 0} iconColor="text-teal-600" iconBg="bg-teal-50" />
        <StatCard icon={TrendingUp} label="High Priority" value={highCount} iconColor="text-red-600" iconBg="bg-red-50" />
        <StatCard icon={Clock} label="Avg Wait" value={`${avgWait}m`} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
      </div>

      {/* Queue list */}
      <div className="page-card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-gray-900 flex items-center gap-2" style={{ fontFamily: "Sora, sans-serif" }}>
            <Radio className="w-5 h-5 text-teal-600" /> Full Queue
          </h2>
          <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
            High → Moderate → Low
          </span>
        </div>

        {!data?.queue.length ? (
          <div className="text-center py-14 text-gray-400">
            <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-gray-200" />
            <p className="font-medium text-gray-500">Queue is empty</p>
            <p className="text-sm">No patients currently waiting</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {data.queue.map((patient, i) => {
              const cfg = SEVERITY_CONFIG[patient.severity];
              const isMe = data.myPatient?._id === patient._id;
              return (
                <div
                  key={patient._id}
                  className={`queue-row flex items-center gap-3 p-4 rounded-xl border transition-all ${
                    isMe
                      ? "border-teal-300 bg-teal-50 ring-2 ring-teal-200 shadow-sm"
                      : "border-gray-100 bg-gray-50 hover:bg-white hover:border-gray-200"
                  }`}
                  style={{ animationDelay: `${i * 0.04}s` }}
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    isMe ? "bg-teal-600 text-white shadow" : "bg-white text-gray-500 border border-gray-200"
                  }`}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                      <span className={`text-sm font-semibold truncate ${isMe ? "text-teal-800" : "text-gray-800"}`}>
                        {isMe ? `${patient.name} (You)` : patient.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Building2 className="w-3 h-3" />{patient.department}
                      </span>
                      <span className="text-xs text-gray-400 hidden sm:flex items-center gap-1">
                        <Stethoscope className="w-3 h-3" />{patient.assignedDoctor}
                      </span>
                    </div>
                  </div>
                  <div className={`flex-shrink-0 px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 ${cfg.badge}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                    {patient.severity}
                  </div>
                  <div className="hidden sm:flex flex-col items-end flex-shrink-0">
                    <div className="text-xs text-gray-400 font-medium">{patient.score}/30</div>
                    <div className="w-12 bg-gray-200 rounded-full h-1.5 mt-1">
                      <div className={`h-1.5 rounded-full ${cfg.bar}`} style={{ width: `${(patient.score / 30) * 100}%` }} />
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right min-w-[3rem]">
                    <div className="text-sm font-bold text-gray-700">{patient.estimatedWait}m</div>
                    <div className="text-xs text-gray-400">wait</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
