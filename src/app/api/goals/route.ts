import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUserId } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";
import { todayKey } from "@/lib/date";

const updateSchema = z.object({
  targetSeconds: z.number().int().min(60).max(86400),
  date: z.string().optional(),
});

export async function GET(request: Request) {
  const authResult = await requireUserId();
  if (authResult instanceof NextResponse) return authResult;

  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") ?? todayKey();

  const goal = await prisma.dailyGoal.findUnique({
    where: {
      userId_date: { userId: authResult.userId, date },
    },
  });

  return NextResponse.json(goal);
}

export async function PUT(request: Request) {
  const authResult = await requireUserId();
  if (authResult instanceof NextResponse) return authResult;

  const body = await request.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          "\uBAA9\uD45C\uB294 1\uBD84~24\uC2DC\uAC04 \uC0AC\uC774\uB85C \uC124\uC815\uD574\uC8FC\uC138\uC694.",
      },
      { status: 400 },
    );
  }

  const date = parsed.data.date ?? todayKey();
  const goal = await prisma.dailyGoal.upsert({
    where: { userId_date: { userId: authResult.userId, date } },
    create: {
      userId: authResult.userId,
      date,
      targetSeconds: parsed.data.targetSeconds,
    },
    update: { targetSeconds: parsed.data.targetSeconds },
  });

  return NextResponse.json(goal);
}
