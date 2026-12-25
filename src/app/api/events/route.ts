import { NextResponse } from "next/server";
import { prisma } from "@/../prisma/prisma";
import { serverError } from "@/lib/api/api-utils";
import { toPublicEvent } from "@/lib/events";

export const dynamic = "force-dynamic";

const MOST_EVENTS = 20;

/**
 * GET: What is on now or still to come, the soonest first. The member portal
 * shows this list.
 */
export async function GET() {
  try {
    const now = new Date();
    const events = await prisma.event.findMany({
      where: { endDate: { gt: now } },
      orderBy: { startDate: "asc" },
      take: MOST_EVENTS,
    });
    return NextResponse.json(events.map((event) => toPublicEvent(event, now)));
  } catch (error) {
    console.error("GET Events Public Error:", error);
    return serverError("Failed to fetch events");
  }
}
