import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/api/api-utils";
import { type AdminSession, getSession } from "@/lib/auth/auth";

export async function GET() {
  const authError = await requireAuth();
  if (authError) return authError;
  const session = (await getSession()) as AdminSession;

  return NextResponse.json({
    email: session.email,
    name: session.name || "Admin",
    avatarUrl: session.avatarUrl || "",
    roles: session.roles || [],
  });
}
