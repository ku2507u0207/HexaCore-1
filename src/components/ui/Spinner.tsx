import { cn } from "@/lib/utils";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: "w-4 h-4 border-2",
  md: "w-8 h-8 border-3",
  lg: "w-12 h-12 border-4",
};

export function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <div
      className={cn(
        "rounded-full border-teal-500 border-t-transparent animate-spin",
        sizes[size],
        className
      )}
    />
  );
}

export function PageLoader({ message = "Loading…" }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] gap-4">
      <Spinner size="lg" />
      <p className="text-gray-400 text-sm animate-pulse">{message}</p>
    </div>
  );
}

export function FullPageLoader({ message = "Loading your portal…" }: { message?: string }) {
  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <Spinner size="lg" />
          <div className="absolute inset-0 rounded-full border-4 border-teal-100" />
        </div>
        <p className="text-gray-500 text-sm">{message}</p>
      </div>
    </div>
  );
}
