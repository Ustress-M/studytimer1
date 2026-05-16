"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatChartDate, formatDurationKorean } from "@/lib/date";

type SubjectStat = {
  subjectId: string | null;
  name: string;
  color: string;
  totalSeconds: number;
};

const WEEKDAYS = [
  "\uC77C",
  "\uC6D4",
  "\uD654",
  "\uC218",
  "\uBAA9",
  "\uAE08",
  "\uD1A0",
];

export function StatsView() {
  const [range, setRange] = useState<"today" | "week" | "month">("today");
  const [loading, setLoading] = useState(true);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [bySubject, setBySubject] = useState<SubjectStat[]>([]);
  const [chartData, setChartData] = useState<{ label: string; minutes: number }[]>([]);
  const [calendar, setCalendar] = useState<{ date: string; totalSeconds: number }[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch(`/api/stats?range=${range}`);
    const data = await res.json();
    setLoading(false);

    if (!res.ok) return;

    setTotalSeconds(data.totalSeconds ?? 0);
    setBySubject(data.bySubject ?? []);

    if (range === "week" && data.daily) {
      setChartData(
        data.daily.map((d: { date: string; totalSeconds: number }) => ({
          label: formatChartDate(d.date),
          minutes: Math.round(d.totalSeconds / 60),
        })),
      );
      setCalendar([]);
    } else if (range === "month" && data.calendar) {
      setCalendar(data.calendar);
      setChartData(
        data.calendar
          .filter((d: { totalSeconds: number }) => d.totalSeconds > 0)
          .map((d: { date: string; totalSeconds: number }) => ({
            label: d.date.slice(8),
            minutes: Math.round(d.totalSeconds / 60),
          })),
      );
    } else {
      setChartData([]);
      setCalendar([]);
    }
  }, [range]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="space-y-6">
      <Tabs value={range} onValueChange={(v) => setRange(v as typeof range)}>
        <TabsList className="grid w-full grid-cols-3 rounded-full">
          <TabsTrigger value="today" className="rounded-full">
            {"\uC624\uB298"}
          </TabsTrigger>
          <TabsTrigger value="week" className="rounded-full">
            {"\uC8FC\uAC04"}
          </TabsTrigger>
          <TabsTrigger value="month" className="rounded-full">
            {"\uC6D4\uAC04"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value={range} className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base text-muted-foreground">
                {"\uCD1D \uACF5\uBD80 \uC2DC\uAC04"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tracking-tight">
                {loading ? "..." : formatDurationKorean(totalSeconds)}
              </p>
            </CardContent>
          </Card>

          {bySubject.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{"\uACFC\uBAA9\uBCC4"}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {bySubject.map((s) => (
                  <Badge
                    key={s.subjectId ?? "none"}
                    variant="secondary"
                    className="gap-2 px-3 py-1.5"
                    style={{ borderLeft: `3px solid ${s.color}` }}
                  >
                    {s.name} ? {formatDurationKorean(s.totalSeconds)}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          )}

          {(range === "week" || range === "month") && chartData.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  {"\uACF5\uBD80 \uC2DC\uAC04 (\uBD84)"}
                </CardTitle>
              </CardHeader>
              <CardContent className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="minutes" fill="#0066cc" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          {range === "month" && calendar.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  {"\uC774\uBC88 \uB2EC \uB2EC\uB825"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  {WEEKDAYS.map((d) => (
                    <span key={d} className="py-1 font-medium text-muted-foreground">
                      {d}
                    </span>
                  ))}
                  {calendar.map((day) => {
                    const dayNum = Number(day.date.slice(8));
                    const studied = day.totalSeconds > 0;
                    return (
                      <div
                        key={day.date}
                        className={`rounded-lg py-2 ${
                          studied
                            ? "bg-primary/15 font-semibold text-primary"
                            : "text-muted-foreground"
                        }`}
                        title={
                          studied
                            ? formatDurationKorean(day.totalSeconds)
                            : undefined
                        }
                      >
                        {dayNum}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
