import { describe, expect, it } from "vitest";
import { type Event, toPublicEvent } from "./events";

const event: Event = {
  id: 1,
  slug: "build-night",
  classification: "Workshop",
  title: "Build night",
  description: "Bring a laptop.",
  startDate: new Date("2027-01-10T18:00:00Z"),
  endDate: new Date("2027-01-10T20:00:00Z"),
  isOnline: true,
  reserveSpotLink: "https://tickets.example/1",
  joinMeetingLink: "https://meet.example/1",
};

describe("toPublicEvent", () => {
  it("keeps the link to join back until the event starts", () => {
    const before = toPublicEvent(event, new Date("2027-01-10T17:59:00Z"));
    expect(before.joinUrl).toBeNull();
    expect(JSON.stringify(before)).not.toContain("meet.example");
    expect(before.reserveUrl).toBe("https://tickets.example/1");
  });

  it("gives the link to join, or the place, while it is on", () => {
    const during = new Date("2027-01-10T18:30:00Z");
    expect(toPublicEvent(event, during).joinUrl).toBe("https://meet.example/1");
    const inPerson = {
      ...event,
      joinMeetingLink: null,
      locationUrl: "https://maps.example/1",
    };
    expect(toPublicEvent(inPerson, during).joinUrl).toBe(
      "https://maps.example/1",
    );
  });
});
