"use client";
import { useState } from "react";
import {
  History,
  Calendar,
  Building2,
  Stethoscope,
  Clock,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Inbox,
  RefreshCw,
  Info,
} from "lucide-react";
import { useHistory } from "@/hooks/useHistory";
import { PageLoader } from "@/components/ui/Spinner";
import { Alert } from "@/components/ui/Alert";

const SEVERITY_CONFIG = {
  High: {
    badge: "bg-red-100 text-red-700 border-red-200",
    bar: "bg-red-500",
    icon: AlertTriangle,
    dot: "bg-red-500",
  },
  Moderate: {
    badge: "bg-amber-100 text-amber-700 border-amber-200",
    bar: "bg-amber-500",
    icon: TrendingUp,
    dot: "bg-amber-500",
  },
  Low: {
    badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
    bar: "bg-emerald-500",
    icon: CheckCircle,
    dot: "bg-emerald-500",
  },
};

const STATUS_STYLES: Record<string, string> = {
  Waiting: "bg-blue-100 text-blue-700 border-blue-200",
  "In Progress": "bg-purple-100 text-purple-700 border-purple-200",
  Completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Cancelled: "bg-gray-100 text-gray-500 border-gray-200",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function HistoryCard({ record }: { record: ReturnType<typeof useHistory>["records"][0] }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = SEVERITY_CONFIG[record.severity];
  const SevIcon = cfg.icon;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        {/* Score circle */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-100 flex flex-col items-center justify-center flex-shrink-0">
          <div className="text-xl font-extrabold text-teal-700 leading-none">{record.score}</div>
          <div className="text-xs text-teal-400 font-medium">/ 30</div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 ${cfg.badge}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                {record.severity}
              </span>
              <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-semibold ${STATUS_STYLES[record.status] ?? STATUS_STYLES.Waiting}`}>
                {record.status}
              </span>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-xs text-gray-400 flex items-center gap-1 justify-end">
                <Calendar className="w-3 h-3" />
                {formatDate(record.createdAt)}
              </div>
              <div className="text-xs text-gray-400 mt-0.5">Queue #{record.queueNumber}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-3 text-sm text-gray-500">
            <div className="flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-gray-400" />
              {record.department}
            </div>
            <div className="flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-gray-400" />
              {record.assignedDoctor}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {record.estimatedWait}m wait
            </div>
          </div>

          {/* Symptoms */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 text-xs text-gray-600 leading-relaxed line-clamp-2">
            <span className="font-semibold text-gray-700">Symptoms: </span>
            {record.symptoms}
          </div>

          {/* Expand toggle */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-xs text-teal-600 font-medium mt-2.5 hover:text-teal-700 transition-colors"
          >
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            {expanded ? "Hide AI reasoning" : "View AI reasoning"}
          </button>
        </div>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-gray-100 animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
              <SevIcon className="w-3.5 h-3.5" />
              AI Scoring Breakdown
            </h4>
            <span className="text-xs text-teal-600 font-semibold bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
              {record.confidence}% confidence
            </span>
          </div>

          <div className="space-y-2 mb-4">
            {record.reasoning.map((r, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2.5">
                <div className="w-5 h-5 bg-teal-100 text-teal-600 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {i + 1}
                </div>
                {r}
              </div>
            ))}
          </div>

          {/* Score bar */}
          <div>
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
              <span className="font-medium">Final Score</span>
              <span className="font-bold text-teal-600">{record.score} / 30</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${cfg.bar} transition-all duration-700`}
                style={{ width: `${(record.score / 30) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

type FilterType = "All" | "Low" | "Moderate" | "High";

export default function HistoryPage() {
  const { records, loading, error, refetch } = useHistory();
  const [filter, setFilter] = useState<FilterType>("All");

  const filtered = filter === "All" ? records : records.filter((r) => r.severity === filter);

  const avgScore = records.length
    ? Math.round(records.reduce((a, r) => a + r.score, 0) / records.length)
    : 0;

  if (loading) return <PageLoader message="Loading your visit history…" />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2" style={{ fontFamily: "Sora, sans-serif" }}>
            <History className="w-6 h-6 text-teal-600" />
            Visit History
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {records.length} total visit{records.length !== 1 ? "s" : ""} recorded
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Severity filter */}
          <div className="flex gap-1.5">
            {(["All", "High", "Moderate", "Low"] as FilterType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  filter === f
                    ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                    : "bg-white text-gray-600 border-gray-200 hover:border-teal-300 hover:text-teal-600"
                }`}
              >
                {f}
                {f !== "All" && (
                  <span className="ml-1 opacity-70">
                    ({records.filter((r) => r.severity === f).length})
                  </span>
                )}
              </button>
            ))}
          </div>
          <button
            onClick={refetch}
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-teal-600 bg-white border border-gray-200 hover:border-teal-300 px-3 py-1.5 rounded-lg transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <Alert type="error" message={`Failed to load history: ${error}`} dismissible />
      )}

      {/* Summary cards */}
      {records.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              label: "Total Visits",
              value: records.length,
              sub: "all time",
              color: "text-teal-600",
              bg: "bg-teal-50",
            },
            {
              label: "High Priority",
              value: records.filter((r) => r.severity === "High").length,
              sub: "visits",
              color: "text-red-600",
              bg: "bg-red-50",
            },
            {
              label: "Avg AI Score",
              value: `${avgScore}/30`,
              sub: "points",
              color: "text-teal-600",
              bg: "bg-teal-50",
            },
            {
              label: "Completed",
              value: records.filter((r) => r.status === "Completed").length,
              sub: "visits",
              color: "text-emerald-600",
              bg: "bg-emerald-50",
            },
          ].map((s) => (
            <div key={s.label} className={`${s.bg} rounded-2xl p-4 text-center border border-white`}>
              <div className={`text-2xl font-extrabold ${s.color} mb-0.5`} style={{ fontFamily: "Sora, sans-serif" }}>
                {s.value}
              </div>
              <div className="text-xs text-gray-500">{s.label}</div>
              <div className="text-xs text-gray-400">{s.sub}</div>
            </div>
          ))}
        </div>
      )}

      {/* AI disclaimer */}
      {records.length > 0 && (
        <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-700">
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
          AI assessments are preliminary and for informational purposes only. Always follow your doctor's advice.
        </div>
      )}

      {/* Records list */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-16 text-center gap-4">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
            <Inbox className="w-8 h-8 text-gray-300" />
          </div>
          <div>
            <h3 className="font-bold text-gray-700 mb-1">
              {filter === "All" ? "No visits yet" : `No ${filter} severity visits`}
            </h3>
            <p className="text-gray-400 text-sm max-w-xs">
              {filter === "All"
                ? "Your visit history will appear here after your first check-in."
                : `You have no ${filter.toLowerCase()} priority check-ins recorded.`}
            </p>
          </div>
          {filter === "All" && (
            <a href="/dashboard" className="btn-primary text-sm py-2.5 px-6">
              Check In Now
            </a>
          )}
          {filter !== "All" && (
            <button
              onClick={() => setFilter("All")}
              className="text-sm text-teal-600 font-medium hover:underline"
            >
              View all visits
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((record, i) => (
            <div key={record._id} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
              <HistoryCard record={record} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
