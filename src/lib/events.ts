/**
 * Utility function to determine the status of an event based on current time.
 */
export const getEventStatus = (event: {
  startDate: Date | string;
  endDate?: Date | string | null;
}) => {
  const now = new Date();
  const start = new Date(event.startDate);
  const end = event.endDate ? new Date(event.endDate) : null;

  if (start > now) return "UPCOMING";
  if (end && now > end) return "COMPLETED";
  if (start <= now && (!end || now <= end)) return "LIVE";
  return "COMPLETED"; // Fallback
};

export type EventStatus = "UPCOMING" | "LIVE" | "COMPLETED";

export interface Event {
  id: number;
  slug: string | null;
  classification: string;
  title: string;
  description: string;
  startDate: string | Date;
  endDate: string | Date;
  isOnline: boolean;
  reserveSpotLink?: string | null;
  joinMeetingLink?: string | null;
  recordedVideoLink?: string | null;
  locationUrl?: string | null;
}

/**
 * An event as other sites get it. The link to join is only given while it is
 * on, the same as on the events page.
 */
export function toPublicEvent(event: Event, now: Date) {
  const isOn = new Date(event.startDate) <= now;
  return {
    id: event.id,
    title: event.title,
    kind: event.classification,
    description: event.description,
    startsAt: event.startDate,
    endsAt: event.endDate,
    isOnline: event.isOnline,
    reserveUrl: event.reserveSpotLink || null,
    joinUrl: (isOn && (event.joinMeetingLink || event.locationUrl)) || null,
  };
}
