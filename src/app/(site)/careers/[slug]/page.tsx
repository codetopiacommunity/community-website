import { differenceInDays, format } from "date-fns";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  Star,
  Timer,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/../prisma/prisma";
import { Container } from "@/components/layout/Container";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const career = await prisma.career
    .findUnique({ where: { slug }, select: { title: true, company: true } })
    .catch(() => null);
  if (!career) return {};
  return {
    title: `${career.title} at ${career.company} · Codetopia Community`,
  };
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let career = null;
  try {
    career = await prisma.career.findUnique({ where: { slug } });
  } catch (error) {
    console.error("CareerDetailPage: failed to fetch career", error);
  }
  if (!career) notFound();

  // Treat expired or closed as not found on the public side
  const now = new Date();
  const expiry = new Date(career.expiryDate);
  const isExpired = career.status === "closed" || expiry < now;
  if (isExpired) notFound();

  const daysLeft = differenceInDays(expiry, now);
  const isUrgent = daysLeft <= 7;

  const desc = career;

  return (
    <div className="flex-1 bg-background text-foreground min-h-screen">
      {/* Top bar */}
      <div className="w-full pt-28 pb-0">
        <Container className="px-4">
          <Link
            href="/careers"
            className="uppercase tracking-widest inline-flex items-center gap-2 font-sans text-xs text-muted-foreground hover:text-foreground transition-colors group mb-10"
          >
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
            All opportunities
          </Link>
        </Container>
      </div>

      {/* Hero */}
      <section className="w-full py-16 md:py-24">
        <Container className="px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div className="flex flex-col gap-6 max-w-3xl">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3">
                {career.isFeatured && (
                  <span className="uppercase tracking-widest inline-flex items-center gap-1 font-sans text-xs bg-foreground text-background px-2 py-1 font-bold">
                    <Star className="h-2.5 w-2.5 fill-current" />
                    Featured
                  </span>
                )}
                <span className="uppercase tracking-widest font-sans text-xs border border-foreground/20 text-muted-foreground px-2 py-1">
                  {career.type}
                </span>
                {desc.duration && (
                  <span className="uppercase tracking-widest font-sans text-xs border border-foreground/20 text-muted-foreground px-2 py-1 flex items-center gap-1">
                    <Timer className="h-2.5 w-2.5" />
                    {desc.duration}
                  </span>
                )}
                <span
                  className={`uppercase tracking-widest font-sans text-xs px-2 py-1 font-bold ${
                    isUrgent
                      ? "bg-foreground text-background border border-foreground"
                      : "bg-foreground/5 text-muted-foreground border border-foreground/20"
                  }`}
                >
                  {daysLeft === 0
                    ? "Expires today"
                    : daysLeft === 1
                      ? "1 day left"
                      : `${daysLeft} days left`}
                </span>
              </div>

              {/* Title */}
              <h1 className="uppercase tracking-tighter text-4xl md:text-6xl font-bold leading-tight font-sans">
                {career.title}
              </h1>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-6 font-mono text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  {career.company}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  {career.location}
                </span>
                {career.duration && (
                  <span className="flex items-center gap-2">
                    <Timer className="h-4 w-4 text-muted-foreground" />
                    {career.duration}
                  </span>
                )}
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  Posted {format(new Date(career.createdAt), "MMM d, yyyy")}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  Closes {format(expiry, "MMM d, yyyy")}
                </span>
              </div>
            </div>

            {/* CTA — desktop */}
            <div className="hidden md:flex flex-col gap-3 shrink-0">
              {career.link ? (
                <Link
                  href={career.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uppercase tracking-widest group flex items-center justify-between gap-6 px-8 py-5 bg-foreground text-background font-sans text-xs font-bold hover:bg-foreground/80 transition-all"
                >
                  Apply now
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              ) : (
                <div className="uppercase tracking-widest flex items-center gap-4 px-8 py-5 bg-foreground/5 text-muted-foreground font-sans text-xs font-bold border border-foreground/20 cursor-not-allowed">
                  <Briefcase className="w-4 h-4" />
                  No application link
                </div>
              )}
              <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground text-center">
                via {career.company}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Body */}
      <section className="w-full py-16 md:py-24">
        <Container className="px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16 lg:gap-24">
            {/* Left: description + requirements */}
            <div className="flex flex-col gap-16">
              {/* About the role */}
              <div className="flex flex-col gap-6">
                <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground flex items-center gap-3">
                  <span className="text-muted-foreground">01 /</span> About the
                  Role
                </span>
                <p className="text-foreground/80 font-mono text-sm leading-relaxed">
                  {desc.aboutRole}
                </p>
              </div>

              {/* Responsibilities */}
              {desc.responsibilities.length > 0 && (
                <div className="flex flex-col gap-6">
                  <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground flex items-center gap-3">
                    <span className="text-muted-foreground">02 /</span>{" "}
                    Responsibilities
                  </span>
                  <ul className="flex flex-col divide-y divide-foreground/15">
                    {desc.responsibilities.map((item, i) => (
                      <li
                        key={item}
                        className="flex items-start gap-4 py-4 group"
                      >
                        <span className="font-mono text-xs text-muted-foreground w-6 shrink-0 mt-0.5">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-foreground/80 font-mono text-sm group-hover:text-foreground transition-colors">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Requirements */}
              {career.requirements.length > 0 && (
                <div className="flex flex-col gap-6">
                  <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground flex items-center gap-3">
                    <span className="text-muted-foreground">03 /</span>{" "}
                    Requirements &amp; Skills
                  </span>
                  <ul className="flex flex-col divide-y divide-foreground/15">
                    {career.requirements.map((req, i) => (
                      <li
                        key={req}
                        className="flex items-center gap-4 py-4 group"
                      >
                        <span className="font-mono text-xs text-muted-foreground w-6 shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-foreground/80 font-mono text-sm group-hover:text-foreground transition-colors">
                          {req}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Nice to Have */}
              {desc.niceToHave.length > 0 && (
                <div className="flex flex-col gap-6">
                  <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground flex items-center gap-3">
                    <span className="text-muted-foreground">04 /</span> Nice to
                    Have
                  </span>
                  <ul className="flex flex-col gap-3">
                    {desc.niceToHave.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                        <span className="text-muted-foreground font-mono text-sm">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* What We Offer */}
              {desc.whatWeOffer.length > 0 && (
                <div className="flex flex-col gap-6">
                  <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground flex items-center gap-3">
                    <span className="text-muted-foreground">05 /</span> What We
                    Offer
                  </span>
                  <ul className="flex flex-col gap-3">
                    {desc.whatWeOffer.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Sparkles className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                        <span className="text-muted-foreground font-mono text-sm">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* How to Apply */}
              {desc.howToApply && (
                <div className="flex flex-col gap-6">
                  <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground flex items-center gap-3">
                    <span className="text-muted-foreground">06 /</span> How to
                    Apply
                  </span>
                  <p className="text-foreground/80 font-mono text-sm leading-relaxed">
                    {desc.howToApply}
                  </p>
                </div>
              )}
            </div>

            {/* Right: sticky sidebar */}
            <aside className="flex flex-col gap-6">
              <div className="sticky top-36 flex flex-col gap-4">
                {/* Summary card */}
                <div className="border border-foreground/20 bg-foreground/5 p-6 flex flex-col gap-5">
                  <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground">
                    Position summary
                  </span>

                  <div className="flex flex-col gap-4">
                    {[
                      {
                        label: "Company",
                        value: career.company,
                        icon: Building2,
                      },
                      {
                        label: "Location",
                        value: career.location,
                        icon: MapPin,
                      },
                      { label: "Type", value: career.type, icon: Briefcase },
                      ...(desc.duration
                        ? [
                            {
                              label: "Duration",
                              value: desc.duration,
                              icon: Timer,
                            },
                          ]
                        : []),
                      {
                        label: "Closes",
                        value: format(expiry, "MMM d, yyyy"),
                        icon: Calendar,
                      },
                    ].map(({ label, value, icon: Icon }) => (
                      <div key={label} className="flex items-start gap-3">
                        <Icon className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                        <div className="flex flex-col gap-0.5">
                          <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground">
                            {label}
                          </span>
                          <span className="font-mono text-xs text-foreground/80">
                            {value}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Countdown */}
                  <div
                    className={`flex items-center justify-between p-3 border ${
                      isUrgent
                        ? "border-foreground/20 bg-foreground/5"
                        : "border-foreground/20 bg-foreground/5"
                    }`}
                  >
                    <span className="uppercase tracking-widest font-sans text-xs text-muted-foreground">
                      Time remaining
                    </span>
                    <span
                      className={`font-mono text-sm font-bold ${
                        isUrgent ? "text-foreground" : "text-foreground/80"
                      }`}
                    >
                      {daysLeft === 0
                        ? "Today"
                        : daysLeft === 1
                          ? "1 day"
                          : `${daysLeft} days`}
                    </span>
                  </div>
                </div>

                {/* CTA — mobile + sidebar */}
                {career.link ? (
                  <Link
                    href={career.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uppercase tracking-widest group flex items-center justify-between px-6 py-4 bg-foreground text-background font-sans text-xs font-bold hover:bg-foreground/80 transition-all"
                  >
                    Apply now
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                ) : (
                  <div className="uppercase tracking-widest flex items-center justify-between px-6 py-4 bg-foreground/5 text-muted-foreground font-sans text-xs font-bold border border-foreground/20 cursor-not-allowed">
                    No application link
                    <ArrowUpRight className="w-4 h-4 opacity-20" />
                  </div>
                )}

                <Link
                  href="/careers"
                  className="uppercase tracking-widest font-sans text-xs text-muted-foreground hover:text-foreground transition-colors text-center"
                >
                  ← View all careers
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
