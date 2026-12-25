import { prisma } from "@/../prisma/prisma";
import { type Event, getEventStatus } from "@/lib/events";
import { EventsClient } from "./EventsClient";

export async function EventsLedger() {
  let events: Event[] = [];
  try {
    const rows = await prisma.event.findMany({ orderBy: { startDate: "asc" } });
    // Everything passed to a client component can be read in the page source,
    // so the meeting link is only sent while the event is live.
    events = rows.map((row) => ({
      ...row,
      joinMeetingLink:
        getEventStatus(row) === "LIVE" ? row.joinMeetingLink : null,
    }));
  } catch (error) {
    console.error("EventsLedger: failed to fetch events", error);
  }
  return <EventsClient initialEvents={events} />;
}
