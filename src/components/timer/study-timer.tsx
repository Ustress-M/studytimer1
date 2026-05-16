"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { TimerDisplay } from "@/components/timer/timer-display";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type SubjectOption = {
  id: string;
  name: string;
  color: string;
};

type StudyTimerProps = {
  subjects: SubjectOption[];
  onSessionSaved: () => void;
};

type TimerMode = "STOPWATCH" | "COUNTDOWN";

export function StudyTimer({ subjects, onSessionSaved }: StudyTimerProps) {
  const [mode, setMode] = useState<TimerMode>("STOPWATCH");
  const [subjectId, setSubjectId] = useState<string>(subjects[0]?.id ?? "");
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [targetMinutes, setTargetMinutes] = useState(25);
  const [targetSeconds, setTargetSeconds] = useState(25 * 60);

  const startTimeRef = useRef<Date | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const displaySeconds =
    mode === "STOPWATCH" ? elapsed : Math.max(0, targetSeconds - elapsed);

  const progress =
    mode === "STOPWATCH"
      ? Math.min(100, (elapsed % 3600) / 36)
      : targetSeconds > 0
        ? ((targetSeconds - displaySeconds) / targetSeconds) * 100
        : 0;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const playCompleteSound = useCallback(() => {
    if (typeof window === "undefined") return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  }, []);

  const saveSession = useCallback(
    async (duration: number) => {
      if (!startTimeRef.current || duration < 1) return;

      const endTime = new Date();
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectId: subjectId || null,
          startTime: startTimeRef.current.toISOString(),
          endTime: endTime.toISOString(),
          duration,
          mode,
        }),
      });

      if (!res.ok) {
        toast.error("\uACF5\uBD80 \uAE30\uB85D \uC800\uC7A5\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.");
        return;
      }

      toast.success("\uACF5\uBD80 \uC2DC\uAC04\uC774 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
      onSessionSaved();
    },
    [mode, onSessionSaved, subjectId],
  );

  const handleStop = useCallback(async () => {
    clearTimer();
    setIsRunning(false);

    const duration = elapsed;
    if (duration >= 1) {
      await saveSession(duration);
    }

    startTimeRef.current = null;
    setElapsed(0);
  }, [clearTimer, elapsed, saveSession]);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;

        if (mode === "COUNTDOWN" && next >= targetSeconds) {
          clearTimer();
          setIsRunning(false);
          playCompleteSound();
          void saveSession(targetSeconds);
          startTimeRef.current = null;
          toast.success(
            "\uBAA9\uD45C \uC2DC\uAC04 \uB2EC\uC131! \uAE30\uB85D\uC774 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
          );
          return 0;
        }

        return next;
      });
    }, 1000);

    return clearTimer;
  }, [
    clearTimer,
    isRunning,
    mode,
    playCompleteSound,
    saveSession,
    targetSeconds,
  ]);

  useEffect(() => {
    if (subjects.length > 0 && !subjectId) {
      setSubjectId(subjects[0].id);
    }
  }, [subjects, subjectId]);

  const handleStart = () => {
    if (mode === "COUNTDOWN" && targetSeconds < 60) {
      toast.error(
        "\uCE74\uC6B4\uD2B8\uB2E4\uC6B4\uC740 \uCD5C\uC18C 1\uBD84 \uC774\uC0C1 \uC124\uC815\uD574\uC8FC\uC138\uC694.",
      );
      return;
    }
    if (!startTimeRef.current) {
      startTimeRef.current = new Date();
    }
    setIsRunning(true);
  };

  const handleReset = () => {
    clearTimer();
    setIsRunning(false);
    setElapsed(0);
    startTimeRef.current = null;
    toast.message("\uD604\uC7AC \uC138\uC158\uC774 \uCD08\uAE30\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
  };

  const applyTargetMinutes = (minutes: number) => {
    const clamped = Math.min(480, Math.max(1, minutes));
    setTargetMinutes(clamped);
    setTargetSeconds(clamped * 60);
    if (!isRunning) setElapsed(0);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <Tabs
        value={mode}
        onValueChange={(v) => {
          if (isRunning) {
            toast.error(
              "\uD0C0\uC774\uBA38 \uC2E4\uD589 \uC911\uC5D0\uB294 \uBAA8\uB4DC\uB97C \uBC14\uAFC0 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
            );
            return;
          }
          setMode(v as TimerMode);
          setElapsed(0);
          startTimeRef.current = null;
        }}
      >
        <TabsList className="rounded-full">
          <TabsTrigger value="STOPWATCH" className="rounded-full px-6">
            {"\uC2A4\uD1B1\uC6CC\uCE58"}
          </TabsTrigger>
          <TabsTrigger value="COUNTDOWN" className="rounded-full px-6">
            {"\uCE74\uC6B4\uD2B8\uB2E4\uC6B4"}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <TimerDisplay
        seconds={displaySeconds}
        progress={progress}
        mode={mode}
        isRunning={isRunning}
      />

      {mode === "COUNTDOWN" && !isRunning && (
        <div className="flex w-full max-w-xs flex-col gap-2">
          <Label htmlFor="target-minutes">
            {"\uBAA9\uD45C \uC2DC\uAC04 (\uBD84)"}
          </Label>
          <div className="flex gap-2">
            <Input
              id="target-minutes"
              type="number"
              min={1}
              max={480}
              value={targetMinutes}
              onChange={(e) => applyTargetMinutes(Number(e.target.value) || 1)}
            />
            <div className="flex gap-1">
              {[15, 25, 50].map((m) => (
                <Button
                  key={m}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => applyTargetMinutes(m)}
                  className={cn(targetMinutes === m && "border-primary")}
                >
                  {m}
                  {"\uBD84"}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-xs space-y-2">
        <Label>{"\uACFC\uBAA9"}</Label>
        <Select
          value={subjectId}
          onValueChange={(v) => v && setSubjectId(v)}
          disabled={isRunning || subjects.length === 0}
        >
          <SelectTrigger>
            <SelectValue
              placeholder={"\uACFC\uBAA9\uC744 \uC120\uD0DD\uD558\uC138\uC694"}
            />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                <span className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  {s.name}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {!isRunning ? (
          <Button
            size="lg"
            className="min-w-28 rounded-full"
            onClick={handleStart}
            disabled={subjects.length === 0}
          >
            {"\uC2DC\uC791"}
          </Button>
        ) : (
          <Button
            size="lg"
            variant="secondary"
            className="min-w-28 rounded-full"
            onClick={() => void handleStop()}
          >
            {"\uC815\uC9C0 \u00B7 \uC800\uC7A5"}
          </Button>
        )}
        <Button
          size="lg"
          variant="outline"
          className="min-w-28 rounded-full"
          onClick={handleReset}
          disabled={isRunning && elapsed === 0}
        >
          {"\uCD08\uAE30\uD654"}
        </Button>
      </div>
    </div>
  );
}
