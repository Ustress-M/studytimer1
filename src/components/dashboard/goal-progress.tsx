"use client";

import { formatDurationKorean } from "@/lib/date";
import { Progress } from "@/components/ui/progress";

type GoalProgressProps = {
  todaySeconds: number;
  targetSeconds: number | null;
};

export function GoalProgress({ todaySeconds, targetSeconds }: GoalProgressProps) {
  if (!targetSeconds) {
    return (
      <div className="rounded-2xl border bg-card p-4 text-center text-sm text-muted-foreground">
        {"\uC124\uC815\uC5D0\uC11C \uC624\uB298\uC758 \uBAA9\uD45C \uC2DC\uAC04\uC744 \uC815\uD574\uBCF4\uC138\uC694."}
      </div>
    );
  }

  const percent = Math.min(100, Math.round((todaySeconds / targetSeconds) * 100));

  return (
    <div className="space-y-3 rounded-2xl border bg-card p-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            {"\uC624\uB298\uC758 \uBAA9\uD45C"}
          </p>
          <p className="text-lg font-semibold">
            {formatDurationKorean(todaySeconds)}{" "}
            <span className="font-normal text-muted-foreground">
              / {formatDurationKorean(targetSeconds)}
            </span>
          </p>
        </div>
        <span className="text-2xl font-semibold text-primary">{percent}%</span>
      </div>
      <Progress value={percent} className="h-2" />
    </div>
  );
}
