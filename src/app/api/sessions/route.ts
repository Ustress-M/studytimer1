import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUserId } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";
import { TimerMode } from "@/generated/prisma";

const createSchema = z.object({
  subjectId: z.string().optional().nullable(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  duration: z.number().int().min(1),
  mode: z.enum(["STOPWATCH", "COUNTDOWN"]),
});

export async function GET(request: Request) {
  const authResult = await requireUserId();
  if (authResult instanceof NextResponse) return authResult;

  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  const where: { userId: string; startTime?: { gte: Date; lt: Date } } = {
    userId: authResult.userId,
  };

  if (date) {
    const start = new Date(`${date}T00:00:00`);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    where.startTime = { gte: start, lt: end };
  }

  const sessions = await prisma.studySession.findMany({
    where,
    include: { subject: true },
    orderBy: { startTime: "desc" },
    take: date ? 100 : 50,
  });

  return NextResponse.json(sessions);
}

export async function POST(request: Request) {
  const authResult = await requireUserId();
  if (authResult instanceof NextResponse) return authResult;

  const body = await request.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "\uC785\uB825\uAC12\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4." },
      { status: 400 },
    );
  }

  if (parsed.data.subjectId) {
    const subject = await prisma.subject.findFirst({
      where: { id: parsed.data.subjectId, userId: authResult.userId },
    });
    if (!subject) {
      return NextResponse.json(
        { error: "\uACFC\uBAA9\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4." },
        { status: 404 },
      );
    }
  }

  const session = await prisma.studySession.create({
    data: {
      userId: authResult.userId,
      subjectId: parsed.data.subjectId ?? null,
      startTime: new Date(parsed.data.startTime),
      endTime: new Date(parsed.data.endTime),
      duration: parsed.data.duration,
      mode: parsed.data.mode as TimerMode,
    },
    include: { subject: true },
  });

  return NextResponse.json(session, { status: 201 });
}
