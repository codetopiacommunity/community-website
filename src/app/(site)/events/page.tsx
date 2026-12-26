import { EventsLedger } from "@/components/events/EventsLedger";
import { PageHeader } from "@/components/layout/PageHeader";

export const dynamic = "force-dynamic";

export default function EventsPage() {
  return (
    <div className="flex-1 bg-background text-foreground min-h-screen">
      <PageHeader title="Events">
        Meetups, workshops and online sessions you can join.
      </PageHeader>

      {/* Ledger */}
      <section className="w-full pb-24">
        <EventsLedger />
      </section>
    </div>
  );
}
