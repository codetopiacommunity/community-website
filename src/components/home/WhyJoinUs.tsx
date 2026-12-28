import {
  ArrowUpRight,
  BadgeCheck,
  Compass,
  GitPullRequest,
  Layers,
  Shapes,
  Signal,
  Ticket,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { JOIN_URL } from "@/lib/data/links";

const reasons = [
  {
    title: "A record, not just access",
    description:
      "Badges, certificates and recognitions earned through reviewed work, written by the people you worked with.",
    icon: BadgeCheck,
  },
  {
    title: "Every discipline",
    description:
      "Whatever your craft, there are people here doing it. No one discipline is the main event and the rest guests.",
    icon: Shapes,
  },
  {
    title: "Every level, honestly",
    description:
      "Complete beginners sit alongside senior practitioners. Say where you actually are and get matched accordingly. Nobody has to pretend.",
    icon: Signal,
  },
  {
    title: "Open to organisations",
    description:
      "Led by Codetopia and run by its members. Any organisation that wants to work with the people here is welcome.",
    icon: Compass,
  },
  {
    title: "Members run it",
    description:
      "The projects, the events, the reviews, the writing. Most of it is open to any member who wants to pick it up.",
    icon: Users,
  },
];

const everyday = [
  {
    title: "Collaborative projects",
    description:
      "Real work, from our own projects and open source to work organisations are welcome to bring.",
    icon: GitPullRequest,
  },
  {
    title: "People ahead of you",
    description:
      "Ask when you are stuck, get your work reviewed, and work alongside people who have already done it.",
    icon: Layers,
  },
  {
    title: "Community events",
    description:
      "Meetups, technical sessions, and hackathons to connect and build together.",
    icon: Ticket,
  },
];

export function WhyJoinUs() {
  return (
    <section className="relative w-full py-32 bg-background text-foreground overflow-hidden">
      <Container className="relative z-10 w-full px-4">
        <div className="mb-16 flex flex-col gap-6">
          <h2 className="uppercase tracking-tighter text-4xl md:text-6xl lg:text-8xl font-bold leading-none font-sans">
            Why join us
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl font-mono max-w-2xl">
            There are a lot of communities out there. Here is what makes this
            one different.
          </p>
        </div>
      </Container>

      {/* The claim */}
      <div className="accent-block mb-20 w-full py-16 md:py-24">
        <Container className="flex w-full flex-col gap-8 px-4">
          <p className="uppercase tracking-tighter text-2xl md:text-4xl lg:text-5xl font-bold leading-tight font-sans max-w-4xl">
            Most communities give you access.
            <br />
            <span className="box-decoration-clone bg-foreground px-2 text-background -ml-2">
              Codetopia Community gives you a record.
            </span>
          </p>

          <div className="flex flex-col gap-6 font-mono text-muted-foreground text-base md:text-lg max-w-3xl">
            <p>
              Anyone can send you an invite link. What happens after is usually
              up to you, and six months later you have nothing to show for the
              time you put in.
            </p>
            <p>
              Here, the work gets written down. You do real work, on a team, a
              project or an event, practitioners review it, and what you did
              becomes part of who you are in the community. A record you never
              had to write about yourself, because the people you worked with
              wrote it for you.
            </p>
            <p>
              And it counts the contributions that normally leave no trace: the
              review you gave a teammate, the session you ran, the person you
              unblocked, the thing you designed, wrote, tested, planned or
              shipped.
            </p>
          </div>

          <Link
            href={JOIN_URL}
            className="uppercase tracking-widest inline-flex items-center gap-3 self-start bg-foreground px-8 py-4 font-sans text-xs font-bold text-background transition-colors hover:bg-foreground/80"
          >
            Join the community
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </Container>
      </div>

      {/* Reasons */}
      <div className="flex flex-col">
        {reasons.map((reason) => (
          <div
            key={reason.title}
            className="group relative transition-all duration-300 hover:bg-foreground/5 cursor-default"
          >
            <Container className="relative z-10 w-full px-4 flex flex-col lg:flex-row items-start lg:items-center justify-between py-8 lg:py-10 gap-4 lg:gap-0">
              <div className="relative z-10 flex items-center gap-5 lg:gap-8 flex-1">
                <reason.icon
                  className="w-6 h-6 lg:w-8 lg:h-8 text-foreground shrink-0"
                  strokeWidth={1.5}
                />
                <h3 className="uppercase tracking-tighter text-2xl lg:text-4xl xl:text-5xl font-bold font-sans transition-colors duration-300">
                  {reason.title}
                </h3>
              </div>

              <div className="relative z-10 flex items-center gap-8 lg:max-w-xl lg:justify-end">
                <p className="text-muted-foreground font-mono text-sm lg:text-base lg:text-right transition-colors duration-300 group-hover:text-foreground">
                  {reason.description}
                </p>
              </div>
            </Container>
          </div>
        ))}
      </div>

      {/* Everyday things */}
      <Container className="relative z-10 w-full px-4 pt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {everyday.map((item) => (
            <div key={item.title} className="flex flex-col gap-4">
              <item.icon
                className="w-6 h-6 text-foreground shrink-0"
                strokeWidth={1.5}
              />
              <h3 className="uppercase tracking-tighter text-xl lg:text-2xl font-bold font-sans">
                {item.title}
              </h3>
              <p className="text-muted-foreground font-mono text-sm lg:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
