"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "@/assets/images/logos/codetopia-community.png";
import { Container } from "./Container";
import { FeaturedCareerBanner } from "./FeaturedCareerBanner";

const JOIN_HREF = "/howtos/getting-started/join-the-community";

// Only the pages most visitors come for. Everything else is one click away in
// the footer, so this stays a plain row with no dropdowns.
const NAV_ITEMS = [
  { label: "How-Tos", href: "/howtos" },
  { label: "Events", href: "/events" },
  { label: "Articles", href: "/articles" },
  { label: "Careers", href: "/careers" },
  { label: "About", href: "/about" },
];

const isActive = (href: string, pathname: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // The line only earns its place once content is passing under the menu.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <FeaturedCareerBanner />
      <header
        className={`sticky top-0 z-50 w-full bg-ink/95 backdrop-blur-sm text-white border-b transition-colors duration-200 ${
          isScrolled ? "border-zinc-800" : "border-transparent"
        }`}
      >
        <Container className="flex h-20 items-center justify-between px-4 md:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center hover:opacity-80 transition-opacity"
          >
            <Image
              src={logo}
              alt="Codetopia"
              width={150}
              height={90}
              priority
              className="object-contain grayscale brightness-200"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-4 py-2 font-sans text-xs uppercase tracking-widest transition-colors duration-200 ${
                    active
                      ? "text-white underline underline-offset-8"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={JOIN_HREF}
              className="ml-4 bg-brand px-5 py-2 font-sans text-xs font-bold uppercase tracking-widest text-black transition-colors duration-200 hover:bg-brand-light"
            >
              Join
            </Link>
          </nav>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </Container>

        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden absolute top-full left-0 w-full bg-ink border-b border-zinc-800 animate-in slide-in-from-top-2"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col px-6 py-6"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href, pathname);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`w-full font-sans text-sm uppercase tracking-widest py-4 border-b border-zinc-800 transition-colors ${
                      active
                        ? "text-white underline underline-offset-8"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href={JOIN_HREF}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-6 w-full bg-brand text-black font-sans font-bold text-xs uppercase tracking-widest px-6 py-4 text-center transition-colors hover:bg-brand-light"
              >
                Join the community
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
