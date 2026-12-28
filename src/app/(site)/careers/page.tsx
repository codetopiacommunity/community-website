import type { Metadata } from "next";
import { CareersListing } from "@/components/careers/CareersListing";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Careers · Codetopia Community",
  description: "Open roles, internships and projects at Codetopia.",
};

export const dynamic = "force-dynamic";

export default function CareersPage() {
  return (
    <div className="flex-1 bg-background text-foreground min-h-screen">
      <PageHeader title="Open roles">
        Roles, internships and projects at Codetopia.
      </PageHeader>

      {/* Listings */}
      <section className="pb-32">
        <CareersListing />
      </section>
    </div>
  );
}
