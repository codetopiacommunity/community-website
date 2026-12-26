import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import groupPhoto from "@/assets/images/impact-stories/djangogirlskoforiduagrouppic.jpg";
import {
  type AboutMemberRecord,
  MemberRecord,
} from "@/components/about/MemberRecord";
import { type AboutFace, TeamFaces } from "@/components/about/TeamFaces";
import { Container } from "@/components/layout/Container";
import {
  Heading,
  InlineLink,
  LeadLink,
  Lit,
  Prose,
  Section,
} from "@/components/layout/Editorial";
import { fetchPortalRecognitions, getPortalProfileUrl } from "@/lib/portal";
import { getTeamData } from "@/lib/team";
import { programmes } from "./data";

export const metadata: Metadata = {
  title: "About us · Codetopia Community",
  description:
    "Who we are, what we do, and what we expect from each other. Read this before you join.",
};

export const revalidate = 60;

/** How many volunteer portraits to show before deferring to /team. */
const FACE_LIMIT = 4;

/**
 * Everything on this page that isn't prose is counted or fetched live. Each
 * source is isolated so an unreachable portal or database costs us one
 * section rather than the whole route — the same trade the Wall of Impact
 * makes.
 */
async function loadAboutData(): Promise<{
  record: AboutMemberRecord | null;
  faces: AboutFace[];
}> {
  const [recognitionsResult, teamResult] = await Promise.allSettled([
    fetchPortalRecognitions(undefined, 60),
    getTeamData(),
  ]);

  const recognitions =
    recognitionsResult.status === "fulfilled" ? recognitionsResult.value : [];
  if (recognitionsResult.status === "rejected") {
    console.error("About: recognitions unavailable", recognitionsResult.reason);
  }

  const members =
    teamResult.status === "fulfilled" ? teamResult.value.members : [];
  if (teamResult.status === "rejected") {
    console.error("About: team data unavailable", teamResult.reason);
  }

  // Prefer a featured recognition, then simply the first published one.
  const featured =
    recognitions.find((r) => r.featuredRank !== null) ??
    recognitions[0] ??
    null;

  const record: AboutMemberRecord | null = featured
    ? {
        name: featured.fullName || featured.username,
        username: featured.username,
        roleLabel: featured.roleLabel,
        awardName: featured.awardName,
        period: featured.period,
        domain: featured.domain,
        impactSummary: featured.impactSummary,
        achievements: featured.achievements,
        imageUrl: featured.profilePictureUrl,
        profileUrl: getPortalProfileUrl(featured.username),
      }
    : null;

  const faces: AboutFace[] = members.slice(0, FACE_LIMIT).map((member) => ({
    slug: member.slug,
    name: member.name,
    role: member.role,
    imageUrl: member.imageUrl,
  }));

  return { record, faces };
}

// The mechanics of signing up — the portal, Discord, the order to do them in
// — live in the how-tos. This page says how the community works; the guides
// say which buttons to press.
const JOIN_GUIDE = "/howtos/getting-started/join-the-community";
const CONTRIBUTE_GUIDE = "/howtos/contributing/ways-to-contribute";

export default async function AboutPage() {
  const { record, faces } = await loadAboutData();

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="dark relative w-full pt-16 pb-12 md:pt-20 md:pb-14 bg-ink overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "linear-gradient(to bottom, #000 20%, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 20%, transparent 95%)",
          }}
        />
        <Container className="relative z-10 px-4">
          <div className="flex flex-col items-start gap-8 md:gap-10">
            <h1 className="tracking-tighter uppercase text-4xl md:text-6xl font-bold text-white leading-tight font-sans">
              We are Codetopia Community
            </h1>
            <Prose>
              Codetopia Community is an open community where people in tech do
              real work together. Members grow through work reviewed by people
              who know the craft, and it all goes on a record that is theirs.{" "}
              <Lit>
                Everyone here started as a beginner, and nobody is expected to
                know everything.
              </Lit>
            </Prose>
          </div>
        </Container>
      </section>

      <Container className="px-4 pb-20 md:pb-28">
        <figure className="flex flex-col gap-3">
          <Image
            src={groupPhoto}
            preload
            alt="Around fifty people from a Django Girls Koforidua event, smiling together for a group photo"
            sizes="(max-width: 1536px) 100vw, 1536px"
            className="h-72 w-full object-cover md:h-auto"
          />
          <figcaption className="font-mono text-sm text-zinc-400">
            Django Girls Koforidua. Photo by KhoPhi.
          </figcaption>
        </figure>
      </Container>

      <Section num="01">
        <Heading>People who make things.</Heading>
        <div className="flex flex-col gap-6">
          <Prose>
            Developers, designers, writers, organisers, and people who are none
            of those yet. Some of us have worked in tech for years. Plenty
            joined without knowing where to start.{" "}
            <Lit>Both are normal here.</Lit>
          </Prose>
          <Prose>
            We started in 2020 as a small group meeting online to show each
            other what they were building. We&rsquo;re based in Ghana, anyone
            anywhere can join, and we&rsquo;re led by{" "}
            <InlineLink href="https://codetopia.org">Codetopia</InlineLink> and
            run by members. Every role is voluntary and unpaid, team leads
            included.
          </Prose>
        </div>
        <TeamFaces faces={faces} />
        <LeadLink href="/team">Meet the team</LeadLink>
      </Section>

      <Section num="02">
        <Heading>What happens here.</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 max-w-4xl">
          {programmes.map((programme) => (
            <div key={programme.tag} className="flex flex-col gap-2.5">
              <h3 className="uppercase tracking-tighter text-lg font-bold font-sans text-foreground">
                {programme.tag}
              </h3>
              <p className="font-mono text-sm leading-loose text-muted-foreground max-w-[42ch]">
                {programme.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section num="03" dark>
        <Heading>We write down what people do.</Heading>
        <div className="flex flex-col gap-6">
          <Prose>
            When you make something, whether code, a guide, a design, an event
            you ran or someone you helped, another member reviews it before it
            counts. If it isn&rsquo;t ready, you&rsquo;re told what&rsquo;s
            missing and you can fix it. Nobody reviews their own work.
          </Prose>
          <Prose>
            What gets approved goes on your record. Over time that becomes a
            public track record of what you&rsquo;ve actually done,{" "}
            <Lit>including the work GitHub never sees</Lit>.
          </Prose>
        </div>
        {record ? <MemberRecord record={record} /> : null}
        <LeadLink href="/wall-of-impact">See the Wall of Impact</LeadLink>
      </Section>

      <Section num="04">
        <Heading>What we expect from each other.</Heading>
        <div className="flex flex-col gap-6">
          <Prose>
            Every member agrees to our{" "}
            <InlineLink href="/code-of-conduct">code of conduct</InlineLink> and
            signs up with their real name and real details.
          </Prose>
          <Prose>
            Beyond that, we expect you to take part. Build something, help
            somebody, share what you know, or show up and keep the lights on. If
            you&rsquo;re not sure where you fit yet, that&rsquo;s completely
            fine. Hang out, join conversations, come to events.
          </Prose>
        </div>
      </Section>

      <section className="w-full bg-background pb-24 text-foreground md:pb-32">
        <Container className="flex flex-col items-start gap-8 px-4">
          <Heading>Anyone can join, and it&rsquo;s free.</Heading>
          <Link
            href={JOIN_GUIDE}
            className="uppercase tracking-widest inline-flex items-center gap-3 bg-foreground px-8 py-4 font-sans text-xs font-bold text-background transition-colors hover:bg-foreground/80"
          >
            Join the community
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Prose>
            You don&rsquo;t have to be a member to help, either. Our repos are
            public, so{" "}
            <InlineLink href={CONTRIBUTE_GUIDE}>
              see how to contribute
            </InlineLink>
            .
          </Prose>
        </Container>
      </section>
    </>
  );
}
