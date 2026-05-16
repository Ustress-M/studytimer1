"use client";

import { formatDuration } from "@/lib/date";
import { cn } from "@/lib/utils";

type TimerDisplayProps = {
  seconds: number;
  progress: number;
  mode: "STOPWATCH" | "COUNTDOWN";
  isRunning: boolean;
};

export function TimerDisplay({
  seconds,
  progress,
  mode,
  isRunning,
}: TimerDisplayProps) {
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center">
      <svg
        className="h-64 w-64 -rotate-90"
        viewBox="0 0 280 280"
        aria-hidden
      >
        <circle
          cx="140"
          cy="140"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-muted/40"
        />
        <circle
          cx="140"
          cy="140"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn(
            "text-primary transition-[stroke-dashoffset] duration-300",
            isRunning && "drop-shadow-sm",
          )}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-5xl font-semibold tracking-tight tabular-nums">
          {formatDuration(seconds)}
        </span>
        <span className="mt-2 text-sm text-muted-foreground">
          {mode === "STOPWATCH"
            ? "\uC2A4\uD1B1\uC6CC\uCE58"
            : "\uCE74\uC6B4\uD2B8\uB2E4\uC6B4"}
        </span>
      </div>
    </div>
  );
}
