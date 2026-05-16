import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUserId } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";

const createSchema = z.object({
  name: z.string().min(1).max(30),
  color: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .optional(),
});

export async function GET() {
  const authResult = await requireUserId();
  if (authResult instanceof NextResponse) return authResult;

  const subjects = await prisma.subject.findMany({
    where: { userId: authResult.userId },
    orderBy: { name: "asc" },
  });
  return NextResponse.json(subjects);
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

  try {
    const subject = await prisma.subject.create({
      data: {
        userId: authResult.userId,
        name: parsed.data.name,
        color: parsed.data.color ?? "#0066cc",
      },
    });
    return NextResponse.json(subject, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "\uAC19\uC740 \uC774\uB984\uC758 \uACFC\uBAA9\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4." },
      { status: 409 },
    );
  }
}
