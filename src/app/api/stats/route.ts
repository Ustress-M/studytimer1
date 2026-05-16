import { NextResponse } from "next/server";
import { requireUserId } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";
import { todayKey, weekStartKeys } from "@/lib/date";
import { addDays, endOfMonth, format, startOfMonth } from "date-fns";

export async function GET(request: Request) {
  const authResult = await requireUserId();
  if (authResult instanceof NextResponse) return authResult;

  const { searchParams } = new URL(request.url);
  const range = searchParams.get("range") ?? "today";

  if (range === "today") {
    const date = todayKey();
    const start = new Date(`${date}T00:00:00`);
    const end = addDays(start, 1);

    const sessions = await prisma.studySession.findMany({
      where: {
        userId: authResult.userId,
        startTime: { gte: start, lt: end },
      },
      include: { subject: true },
    });

    const totalSeconds = sessions.reduce((sum, s) => sum + s.duration, 0);
    const bySubject = aggregateBySubject(sessions);

    return NextResponse.json({ range, date, totalSeconds, bySubject, sessions });
  }

  if (range === "week") {
    const keys = weekStartKeys(7);
    const start = new Date(`${keys[0]}T00:00:00`);
    const end = addDays(new Date(`${keys[keys.length - 1]}T00:00:00`), 1);

    const sessions = await prisma.studySession.findMany({
      where: {
        userId: authResult.userId,
        startTime: { gte: start, lt: end },
      },
      include: { subject: true },
    });

    const daily = keys.map((date) => {
      const dayStart = new Date(`${date}T00:00:00`);
      const dayEnd = addDays(dayStart, 1);
      const daySessions = sessions.filter(
        (s) => s.startTime >= dayStart && s.startTime < dayEnd,
      );
      return {
        date,
        totalSeconds: daySessions.reduce((sum, s) => sum + s.duration, 0),
      };
    });

    return NextResponse.json({
      range,
      daily,
      totalSeconds: daily.reduce((sum, d) => sum + d.totalSeconds, 0),
      bySubject: aggregateBySubject(sessions),
    });
  }

  if (range === "month") {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const sessions = await prisma.studySession.findMany({
      where: {
        userId: authResult.userId,
        startTime: { gte: monthStart, lte: monthEnd },
      },
    });

    const daysInMonth = monthEnd.getDate();
    const monthKey = format(now, "yyyy-MM");
    const calendar: { date: string; totalSeconds: number }[] = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${monthKey}-${String(day).padStart(2, "0")}`;
      const dayStart = new Date(`${date}T00:00:00`);
      const dayEnd = addDays(dayStart, 1);
      const daySessions = sessions.filter(
        (s) => s.startTime >= dayStart && s.startTime < dayEnd,
      );
      calendar.push({
        date,
        totalSeconds: daySessions.reduce((sum, s) => sum + s.duration, 0),
      });
    }

    return NextResponse.json({
      range,
      month: monthKey,
      calendar,
      totalSeconds: sessions.reduce((sum, s) => sum + s.duration, 0),
    });
  }

  return NextResponse.json(
    { error: "range must be today, week, or month" },
    { status: 400 },
  );
}

function aggregateBySubject(
  sessions: {
    duration: number;
    subject: { id: string; name: string; color: string } | null;
  }[],
) {
  const map = new Map<
    string,
    { subjectId: string | null; name: string; color: string; totalSeconds: number }
  >();

  for (const session of sessions) {
    const key = session.subject?.id ?? "none";
    const existing = map.get(key);
    if (existing) {
      existing.totalSeconds += session.duration;
    } else {
      map.set(key, {
        subjectId: session.subject?.id ?? null,
        name: session.subject?.name ?? "\uBBF8\uBD84\uB958",
        color: session.subject?.color ?? "#7a7a7a",
        totalSeconds: session.duration,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => b.totalSeconds - a.totalSeconds);
}
