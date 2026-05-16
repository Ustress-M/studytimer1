import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function requireUserId(): Promise<
  { userId: string } | NextResponse
> {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "\uB85C\uADF8\uC778\uC774 \uD544\uC694\uD569\uB2C8\uB2E4." },
      { status: 401 },
    );
  }
  return { userId: session.user.id };
}
