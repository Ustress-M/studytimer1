"use client";

import { useCallback, useEffect, useState } from "react";
import { StudyTimer, type SubjectOption } from "@/components/timer/study-timer";
import { GoalProgress } from "@/components/dashboard/goal-progress";
import { formatDurationKorean } from "@/lib/date";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DashboardClient() {
  const [subjects, setSubjects] = useState<SubjectOption[]>([]);
  const [todaySeconds, setTodaySeconds] = useState(0);
  const [targetSeconds, setTargetSeconds] = useState<number | null>(null);

  const refresh = useCallback(async () => {
    const [subjectsRes, statsRes, goalRes] = await Promise.all([
      fetch("/api/subjects"),
      fetch("/api/stats?range=today"),
      fetch("/api/goals"),
    ]);

    if (subjectsRes.ok) {
      setSubjects(await subjectsRes.json());
    }
    if (statsRes.ok) {
      const stats = await statsRes.json();
      setTodaySeconds(stats.totalSeconds ?? 0);
    }
    if (goalRes.ok) {
      const goal = await goalRes.json();
      setTargetSeconds(goal?.targetSeconds ?? null);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {"\uC624\uB298\uB3C4 \uC5F4\uD488\uD0C0"}
        </h1>
        <p className="mt-1 text-muted-foreground">
          {"\uC9C0\uAE08 \uACF5\uBD80\uD55C \uC2DC\uAC04 \u00B7 "}
          {formatDurationKorean(todaySeconds)}
        </p>
      </div>

      <GoalProgress todaySeconds={todaySeconds} targetSeconds={targetSeconds} />

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">{"\uD0C0\uC774\uBA38"}</CardTitle>
        </CardHeader>
        <CardContent>
          <StudyTimer subjects={subjects} onSessionSaved={refresh} />
        </CardContent>
      </Card>
    </div>
  );
}
