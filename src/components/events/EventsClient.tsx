"use client";

import { format, isSameDay } from "date-fns";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/layout/EmptyState";
import { type Event, getEventStatus } from "@/lib/events";

const cx = "mx-auto w-full max-w-screen-2xl px-6 lg:px-12";

function formatWhen(event: Event) {
  const start = new Date(event.startDate);
  const end = event.endDate ? new Date(event.endDate) : null;
  return {
    day:
      end && !isSameDay(start, end)
        ? `${format(start, "MMM d")} to ${format(end, "MMM d, yyyy")}`
        : format(start, "MMM d, yyyy"),
    time: format(start, "h:mm a"),
  };
}

/** The one useful thing to do with an event right now, if there is one. */
function getAction(event: Event) {
  const status = getEventStatus(event);
  if (status === "COMPLETED") {
    return event.recordedVideoLink
      ? { label: "Watch the recording", href: event.recordedVideoLink }
      : null;
  }
  if (status === "LIVE") {
    const href = event.joinMeetingLink || event.locationUrl;
    return href
      ? { label: event.isOnline ? "Join now" : "Get directions", href }
      : null;
  }
  return event.reserveSpotLink
    ? { label: "Reserve a spot", href: event.reserveSpotLink }
    : null;
}

function EventRow({ event }: { event: Event }) {
  const status = getEventStatus(event);
  const past = status === "COMPLETED";
  const when = formatWhen(event);
  const action = getAction(event);

  return (
    <li className="grid grid-cols-1 lg:grid-cols-[14rem_1fr_auto] items-start gap-4 lg:gap-12 border-t border-foreground/20 py-10 first:border-t-0 first:pt-0 last:pb-0">
      <div className="font-mono text-sm text-muted-foreground lg:pt-1.5">
        {status === "LIVE" ? (
          <p className="font-bold text-foreground">Happening now</p>
        ) : (
          <p className="text-foreground">{when.day}</p>
        )}
        {!past && <p className="mt-1">{when.time}</p>}
        <p className="mt-1">
          {event.classification}, {event.isOnline ? "online" : "in person"}
        </p>
      </div>

      <div className="flex min-w-0 flex-col gap-3">
        <h3 className="uppercase tracking-tight text-2xl md:text-3xl font-bold font-sans text-foreground break-words">
          {event.title}
        </h3>
        <p className="text-muted-foreground font-mono text-sm max-w-2xl leading-relaxed">
          {event.description}
        </p>
      </div>

      {action && (
        <Link
          href={action.href}
          target="_blank"
          className={
            past
              ? "inline-flex items-center gap-2 font-mono text-sm text-foreground underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground transition-colors lg:pt-1.5"
              : "uppercase tracking-widest inline-flex items-center gap-3 bg-foreground px-6 py-4 font-sans text-xs font-bold text-background transition-colors hover:bg-foreground/80"
          }
        >
          {action.label}
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      )}
    </li>
  );
}

const headingClass =
  "uppercase tracking-tighter text-2xl md:text-3xl font-bold font-sans text-foreground";

/** What is coming, then what has been. No filters: the order does the work. */
export function EventsClient({ initialEvents }: { initialEvents: Event[] }) {
  // Events arrive oldest first: right for what is coming, reversed for the past.
  const next = initialEvents.filter((e) => getEventStatus(e) !== "COMPLETED");
  const past = initialEvents
    .filter((e) => getEventStatus(e) === "COMPLETED")
    .reverse();

  return (
    <div className="flex flex-col gap-20">
      {next.length > 0 ? (
        <>
          <section className="accent-block py-14 md:py-20">
            <div className={`${cx} flex flex-col gap-8`}>
              <h2 className={headingClass}>Next up</h2>
              <ul>
                <EventRow event={next[0]} />
              </ul>
            </div>
          </section>
          {next.length > 1 && (
            <section className={`${cx} flex flex-col gap-8`}>
              <h2 className={headingClass}>After that</h2>
              <ul>
                {next.slice(1).map((event) => (
                  <EventRow key={event.id} event={event} />
                ))}
              </ul>
            </section>
          )}
        </>
      ) : (
        <section className="accent-block">
          <div className={cx}>
            <EmptyState
              title="No events planned right now"
              links={[
                {
                  label: "Add our events to your calendar",
                  href: "/howtos/getting-started/add-event-to-calendar",
                },
              ]}
            >
              New events are posted here and in #announcements on Discord. Add
              our calendar and they show up on your phone as soon as we add
              them.
            </EmptyState>
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section className={`${cx} flex flex-col gap-8`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={headingClass}>Past events</h2>
            <Link
              href="/gallery"
              className="font-mono text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/40 hover:text-foreground transition-colors"
            >
              See photos
            </Link>
          </div>
          <ul>
            {past.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
