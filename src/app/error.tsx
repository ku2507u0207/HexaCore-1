"use client";
import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "Sora, sans-serif" }}>
          Something went wrong
        </h1>
        <p className="text-gray-500 mb-2 leading-relaxed">
          An unexpected error occurred. This has been logged and we'll look into it.
        </p>
        {error.digest && (
          <p className="text-xs text-gray-400 font-mono mb-8">Error ID: {error.digest}</p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={reset} className="btn-primary flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
          <Link href="/" className="btn-secondary flex items-center justify-center gap-2">
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
