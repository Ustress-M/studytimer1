"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type GoalSettingsProps = {
  initialHours: number;
  initialMinutes: number;
};

export function GoalSettings({
  initialHours,
  initialMinutes,
}: GoalSettingsProps) {
  const [hours, setHours] = useState(initialHours);
  const [minutes, setMinutes] = useState(initialMinutes);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    const totalSeconds = hours * 3600 + minutes * 60;
    if (totalSeconds < 60) {
      toast.error("\uBAA9\uD45C\uB294 \uCD5C\uC18C 1\uBD84 \uC774\uC0C1\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4.");
      return;
    }

    setSaving(true);
    const res = await fetch("/api/goals", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetSeconds: totalSeconds }),
    });
    setSaving(false);

    if (!res.ok) {
      toast.error("\uBAA9\uD45C \uC800\uC7A5\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.");
      return;
    }
    toast.success("\uC624\uB298\uC758 \uBAA9\uD45C\uAC00 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{"\uD558\uB8E8 \uBAA9\uD45C"}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {
            "\uC624\uB298 \uB2EC\uC131\uD558\uACE0 \uC2F6\uC740 \uCD1D \uACF5\uBD80 \uC2DC\uAC04\uC744 \uC124\uC815\uD558\uC138\uC694."
          }
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="goal-hours">{"\uC2DC\uAC04"}</Label>
            <Input
              id="goal-hours"
              type="number"
              min={0}
              max={24}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="goal-minutes">{"\uBD84"}</Label>
            <Input
              id="goal-minutes"
              type="number"
              min={0}
              max={59}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value) || 0)}
            />
          </div>
        </div>
        <Button className="w-full rounded-full" onClick={() => void save()} disabled={saving}>
          {saving ? "\uC800\uC7A5 \uC911\u2026" : "\uBAA9\uD45C \uC800\uC7A5"}
        </Button>
      </CardContent>
    </Card>
  );
}
