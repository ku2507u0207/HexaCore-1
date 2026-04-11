"use client";
import { useState, useEffect } from "react";

export interface PatientRecord {
  _id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  department: string;
  symptoms: string;
  severity: "Low" | "Moderate" | "High";
  score: number;
  confidence: number;
  reasoning: string[];
  estimatedWait: number;
  queueNumber: number;
  assignedDoctor: string;
  status: "Waiting" | "In Progress" | "Completed" | "Cancelled";
  createdAt: string;
}

export function useHistory() {
  const [records, setRecords] = useState<PatientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchHistory() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/patient/history");
      if (!res.ok) throw new Error("Failed to load history");
      const data = await res.json();
      setRecords(data.patients ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHistory();
  }, []);

  return { records, loading, error, refetch: fetchHistory };
}
