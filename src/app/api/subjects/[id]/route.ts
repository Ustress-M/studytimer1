import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUserId } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";

const updateSchema = z.object({
  name: z.string().min(1).max(30).optional(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
});

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const authResult = await requireUserId();
  if (authResult instanceof NextResponse) return authResult;

  const { id } = await params;
  const body = await request.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "입력값이 올바르지 않습니다." }, { status: 400 });
  }

  const existing = await prisma.subject.findFirst({
    where: { id, userId: authResult.userId },
  });
  if (!existing) {
    return NextResponse.json({ error: "과목을 찾을 수 없습니다." }, { status: 404 });
  }

  try {
    const subject = await prisma.subject.update({
      where: { id },
      data: parsed.data,
    });
    return NextResponse.json(subject);
  } catch {
    return NextResponse.json(
      { error: "같은 이름의 과목이 이미 있습니다." },
      { status: 409 },
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const authResult = await requireUserId();
  if (authResult instanceof NextResponse) return authResult;

  const { id } = await params;
  const existing = await prisma.subject.findFirst({
    where: { id, userId: authResult.userId },
  });
  if (!existing) {
    return NextResponse.json({ error: "과목을 찾을 수 없습니다." }, { status: 404 });
  }

  await prisma.subject.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
