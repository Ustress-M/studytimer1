"use client";

import { useCallback, useEffect, useState } from "react";
import { GoalSettings } from "@/components/settings/goal-settings";
import {
  SubjectManager,
  type Subject,
} from "@/components/settings/subject-manager";

export function SettingsClient() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [goalHours, setGoalHours] = useState(3);
  const [goalMinutes, setGoalMinutes] = useState(0);

  const refresh = useCallback(async () => {
    const [subjectsRes, goalRes] = await Promise.all([
      fetch("/api/subjects"),
      fetch("/api/goals"),
    ]);

    if (subjectsRes.ok) {
      setSubjects(await subjectsRes.json());
    }

    if (goalRes.ok) {
      const goal = await goalRes.json();
      if (goal?.targetSeconds) {
        setGoalHours(Math.floor(goal.targetSeconds / 3600));
        setGoalMinutes(Math.floor((goal.targetSeconds % 3600) / 60));
      }
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold tracking-tight">{"\uC124\uC815"}</h1>
      <GoalSettings initialHours={goalHours} initialMinutes={goalMinutes} />
      <SubjectManager subjects={subjects} onChange={refresh} />
    </div>
  );
}
