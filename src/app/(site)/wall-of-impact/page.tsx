import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { WallOfImpact } from "@/components/about/WallOfImpact";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { toRecognitionCategory } from "@/lib/data/recognition";
import { fetchPortalRecognitions, getPortalProfileUrl } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Wall of Impact · Codetopia Community",
  description:
    "Members who made a real difference in Codetopia Community, and what they did.",
};

export const revalidate = 60;

/**
 * Entries are loaded here rather than in the client grid so the wall arrives
 * in the HTML — this page exists to name people publicly, which is worth
 * nothing if crawlers and link previews see an empty shell.
 */
async function loadEntries() {
  try {
    const recognitions = await fetchPortalRecognitions(undefined, 60);
    return recognitions.map((r) => ({
      id: r.id,
      slug: r.slug || r.id,
      name: r.fullName || r.username,
      role: r.roleLabel,
      // Empty when the member has no uploaded picture — the wall renders a
      // typographic poster in that case. Don't substitute a generated avatar
      // here: it gets stretched into a 3:4 portrait and looks broken.
      image: r.profilePictureUrl,
      coverImage: r.coverImageUrl,
      category: toRecognitionCategory(r.category),
      awardName: r.awardName,
      period: r.period,
      impactSummary: r.impactSummary,
      domain: r.domain,
      achievements: r.achievements,
      username: r.username,
      profileUrl: getPortalProfileUrl(r.username),
    }));
  } catch (error) {
    // Portal unreachable — render the page with an empty wall rather than
    // failing the whole route.
    console.error("Wall of Impact load failed:", error);
    return [];
  }
}

export default async function ImpactPage() {
  const entries = await loadEntries();

  return (
    <div className="dark flex-1 bg-ink text-white min-h-screen">
      <PageHeader title="Wall of Impact">
        Members who made a real difference here.
      </PageHeader>

      {/* Main recognition grid */}
      <WallOfImpact items={entries} />

      {/* With no one on the wall yet, the empty state says this instead. */}
      {entries.length > 0 && (
        <section className="area area-community w-full py-20 md:py-24">
          <Container className="flex flex-col items-start gap-8 px-4">
            <p className="font-sans text-2xl font-bold leading-snug tracking-tight md:text-4xl max-w-4xl text-balance">
              Team leads add people who made a real difference here: through
              code, design, events, writing or helping someone who was stuck.
            </p>
            <Link
              href="/howtos/contributing/help-out"
              className="uppercase tracking-widest inline-flex items-center gap-3 bg-foreground px-8 py-4 font-sans text-xs font-bold text-white transition-colors hover:bg-foreground/80"
            >
              See how to help
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Container>
        </section>
      )}
    </div>
  );
}
