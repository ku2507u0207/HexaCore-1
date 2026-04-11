"use client";
import { useState, useEffect, useCallback, useRef } from "react";

export interface QueuePatient {
  _id: string;
  name: string;
  department: string;
  severity: "Low" | "Moderate" | "High";
  score: number;
  estimatedWait: number;
  queueNumber: number;
  assignedDoctor: string;
  priority: number;
  userId: string;
  createdAt: string;
}

export interface QueueState {
  queue: QueuePatient[];
  myPatient: QueuePatient | null;
  myPosition: number | null;
  totalWaiting: number;
}

export function useQueue(pollInterval = 30000) {
  const [data, setData] = useState<QueueState | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchQueue = useCallback(async (silent = false) => {
    if (!silent) setRefreshing(true);
    setError(null);
    try {
      const res = await fetch("/api/patient/queue");
      if (!res.ok) throw new Error("Failed to fetch queue");
      const json: QueueState = await res.json();
      setData(json);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchQueue(true);
    intervalRef.current = setInterval(() => fetchQueue(true), pollInterval);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchQueue, pollInterval]);

  async function cancelCheckin(id: string) {
    try {
      const res = await fetch(`/api/patient/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Cancelled" }),
      });
      if (res.ok) {
        await fetchQueue(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  return {
    data,
    loading,
    refreshing,
    error,
    lastUpdated,
    refresh: () => fetchQueue(false),
    cancelCheckin,
  };
}
