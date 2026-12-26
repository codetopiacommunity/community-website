import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import heroBg from "@/assets/images/django-girls.jpg";
import { Container } from "@/components/layout/Container";
import { JOIN_URL } from "@/lib/data/links";

const WORDS = ["grow.", "collaborate.", "lead.", "build.", "ship.", "connect."];

/**
 * One claim, one action.
 *
 * The member cards deliberately live in the section below rather than here:
 * drifting rows of faces are the strongest motion on the page, and beside
 * the join CTA they win an attention fight that the CTA needs to win.
 */
export function Hero() {
  return (
    <section className="relative w-full min-h-[calc(100svh-80px)] flex flex-col bg-ink">
      {/* On phones the photo is wider than the screen and cropped, so `sizes`
          asks for a little more than the screen's width. */}
      <div className="absolute inset-x-0 top-0 z-0 h-[70%] md:h-full">
        <Image
          src={heroBg}
          alt=""
          fill
          preload
          sizes="(max-width: 767px) 120vw, 100vw"
          className="object-cover object-[18%_0%] md:object-bottom"
        />
      </div>
      {/* Light over the faces, dark behind the text at the bottom. */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-ink from-38% via-ink/50 via-60% to-ink/10 md:from-0% md:via-50% md:via-ink/60 md:to-ink/25" />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(24,24,27,0.5) 100%)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-0 pt-16 pb-16">
        <Container className="flex flex-col gap-10 md:gap-12">
          {/* Headline */}
          <h1 className="tracking-tighter uppercase text-[13vw] md:text-[10vw] lg:text-[8.5vw] xl:text-[7.5vw] font-bold text-white leading-[0.88] font-sans">
            {/* One plain sentence for screen readers and search engines, which
                would otherwise get all six words run together. */}
            <span className="sr-only">
              Where builders grow, collaborate, lead, build, ship and connect.
            </span>
            <span aria-hidden="true">Where builders</span>
            <br />
            {/*
              CSS grid stacking: all words occupy the same grid cell (1/1),
              so the container sizes to the widest word and they layer on top of
              each other. CSS animation with staggered delays cycles visibility.
              No JS needed — works identically on every device.
            */}
            <span
              aria-hidden="true"
              className="text-brand"
              style={{ display: "inline-grid" }}
            >
              {WORDS.map((word, i) => (
                <span
                  key={word}
                  style={{
                    gridArea: "1 / 1",
                    opacity: 0,
                    animation: "hero-word-cycle 12s ease-in-out infinite",
                    animationDelay: `${i * 2}s`,
                  }}
                >
                  {word}
                </span>
              ))}
            </span>
          </h1>

          {/* Description + CTA */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <p className="text-zinc-100 text-base md:text-lg font-mono leading-relaxed max-w-md">
              An open community where people in tech do real work together,
              reviewed by people who know the craft.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <Link
                href={JOIN_URL}
                className="uppercase tracking-widest group inline-flex items-center gap-3 bg-brand text-black px-8 py-4 font-bold text-xs font-sans transition-all duration-300 hover:bg-brand-light border border-brand"
              >
                Join the community
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
