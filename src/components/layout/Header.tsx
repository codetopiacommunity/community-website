"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import logo from "@/assets/images/logos/codetopia-community.png";
import { Container } from "./Container";
import { FeaturedCareerBanner } from "./FeaturedCareerBanner";

type NavLink = {
  label: string;
  href: string;
  description?: string;
};

type StandaloneNavItem = {
  type: "link";
  label: string;
  href: string;
};

type MegaMenuNavItem = {
  type: "megamenu";
  label: string;
  children: NavLink[];
};

type NavItem = StandaloneNavItem | MegaMenuNavItem;

const JOIN_HREF = "/howtos/getting-started/join-the-community";

const NAV_ITEMS: NavItem[] = [
  { type: "link", label: "How-Tos", href: "/howtos" },
  {
    type: "megamenu",
    label: "Events",
    children: [
      {
        label: "Events",
        href: "/events",
        description: "What is coming up, and what we have done",
      },
      {
        label: "Gallery",
        href: "/gallery",
        description: "Photos from our events",
      },
    ],
  },
  {
    type: "megamenu",
    label: "Community",
    children: [
      {
        label: "The team",
        href: "/team",
        description: "The people who run the community",
      },
      {
        label: "Spotlight",
        href: "/spotlight",
        description: "Members doing great work",
      },
      {
        label: "Wall of Impact",
        href: "/wall-of-impact",
        description: "Our thank-you to people who made a difference",
      },
      {
        label: "Articles",
        href: "/articles",
        description: "Written by our members",
      },
    ],
  },
  { type: "link", label: "Careers", href: "/careers" },
  {
    type: "megamenu",
    label: "About",
    children: [
      {
        label: "About us",
        href: "/about",
        description: "Who we are and how it started",
      },
      {
        label: "Code of conduct",
        href: "/code-of-conduct",
        description: "How we treat each other",
      },
      {
        label: "Work with us",
        href: "/work-with-us",
        description: "For organisations: partner, speak or host",
      },
      {
        label: "Verify a certificate",
        href: "/verify",
        description: "Check a certificate is really from us",
      },
    ],
  },
];

function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.type === "link") {
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }
  return item.children.some(
    (child) => pathname === child.href || pathname.startsWith(`${child.href}/`),
  );
}

function DesktopNav({
  pathname,
  activeItem,
  onMegaMenuEnter,
  onMegaMenuLeave,
  onMegaMenuKeyToggle,
}: {
  pathname: string;
  activeItem: string | null;
  onMegaMenuEnter: (label: string) => void;
  onMegaMenuLeave: () => void;
  onMegaMenuKeyToggle: (label: string) => void;
}) {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden lg:flex items-center gap-1"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = isNavItemActive(item, pathname);

        if (item.type === "link") {
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`px-4 py-2 font-sans text-xs uppercase tracking-widest transition-colors duration-200 ${
                isActive
                  ? "text-white underline underline-offset-8"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <button
            key={item.label}
            type="button"
            onMouseEnter={() => onMegaMenuEnter(item.label)}
            onMouseLeave={onMegaMenuLeave}
            // A click with no pointer behind it (detail 0) is Enter or Space.
            // A mouse has already opened the menu by hovering, so its click
            // only keeps it open.
            onClick={(e) =>
              e.detail === 0
                ? onMegaMenuKeyToggle(item.label)
                : onMegaMenuEnter(item.label)
            }
            aria-expanded={activeItem === item.label}
            aria-controls="mega-menu"
            data-menu-trigger={item.label}
            className={`flex items-center gap-1.5 px-4 py-2 font-sans text-xs uppercase tracking-widest transition-colors duration-200 ${
              isActive
                ? "text-white underline underline-offset-8"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            {item.label}
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-200 ${activeItem === item.label ? "rotate-180" : ""}`}
            />
          </button>
        );
      })}
      <Link
        href={JOIN_HREF}
        className="ml-4 bg-brand px-5 py-2 font-sans text-xs font-bold uppercase tracking-widest text-black transition-colors duration-200 hover:bg-brand-light"
      >
        Join
      </Link>
    </nav>
  );
}

function MobileMenu({
  expandedMobileItem,
  setExpandedMobileItem,
  onClose,
  pathname,
}: {
  expandedMobileItem: string | null;
  setExpandedMobileItem: (label: string | null) => void;
  onClose: () => void;
  pathname: string;
}) {
  return (
    <div
      id="mobile-menu"
      className="lg:hidden absolute top-full left-0 w-full bg-ink border-b border-zinc-800 animate-in slide-in-from-top-2"
    >
      <nav aria-label="Mobile navigation" className="flex flex-col px-6 py-6">
        {NAV_ITEMS.map((item) => {
          const isActive = isNavItemActive(item, pathname);

          if (item.type === "link") {
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`w-full font-sans text-sm uppercase tracking-widest py-4 border-b border-zinc-800 last:border-none transition-colors ${
                  isActive
                    ? "text-white underline underline-offset-8"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          }

          const isExpanded = expandedMobileItem === item.label;

          return (
            <div
              key={item.label}
              className="border-b border-zinc-800 last:border-none"
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() =>
                  setExpandedMobileItem(isExpanded ? null : item.label)
                }
                className={`w-full flex items-center justify-between font-sans text-sm uppercase tracking-widest py-4 transition-colors ${
                  isActive
                    ? "text-white underline underline-offset-8"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                />
              </button>
              {isExpanded && (
                <div className="flex flex-col pb-4 animate-in slide-in-from-top-1 duration-150">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={onClose}
                      className="block pl-4 py-2.5 font-sans text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <Link
          href={JOIN_HREF}
          onClick={onClose}
          className="mt-6 w-full bg-brand text-black font-sans font-bold text-xs uppercase tracking-widest px-6 py-4 text-center transition-colors hover:bg-brand-light"
        >
          Join the community
        </Link>
      </nav>
    </div>
  );
}

function MobileMenuToggle({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      onClick={onToggle}
      className="lg:hidden p-2 text-zinc-400 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
    >
      {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState<string | null>(null);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(
    null,
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // The line only earns its place once content is passing under the menu.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveNavItem(label);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setActiveNavItem(null), 100);
  };

  // Opening by keyboard moves focus to that menu's first link: the panel sits
  // after the whole header, so Tab alone would pass every other item first.
  const handleKeyToggle = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (activeNavItem === label) {
      setActiveNavItem(null);
      return;
    }
    flushSync(() => setActiveNavItem(label));
    wrapperRef.current
      ?.querySelector<HTMLElement>(`[data-menu="${label}"] a`)
      ?.focus();
  };

  return (
    <>
      <FeaturedCareerBanner />
      {/* biome-ignore lint/a11y/noStaticElementInteractions: only listens for Escape and focus leaving the menu inside it */}
      <div
        ref={wrapperRef}
        className="sticky top-0 z-50 w-full"
        onKeyDown={(e) => {
          if (e.key !== "Escape" || activeNavItem === null) return;
          wrapperRef.current
            ?.querySelector<HTMLElement>(
              `[data-menu-trigger="${activeNavItem}"]`,
            )
            ?.focus();
          setActiveNavItem(null);
        }}
        onBlur={(e) => {
          // No related target means a click on the page or a switched window;
          // hovering looks after those.
          if (
            e.relatedTarget &&
            !e.currentTarget.contains(e.relatedTarget as Node)
          ) {
            setActiveNavItem(null);
          }
        }}
      >
        <header
          className={`w-full bg-ink/95 backdrop-blur-sm text-white border-b transition-colors duration-200 ${
            isScrolled || activeNavItem !== null
              ? "border-zinc-800"
              : "border-transparent"
          }`}
        >
          <Container className="flex h-20 items-center justify-between px-4 md:px-6">
            {/* Logo */}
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

            {/* Right side */}
            <div className="flex items-center gap-6">
              <DesktopNav
                pathname={pathname}
                activeItem={activeNavItem}
                onMegaMenuEnter={handleMouseEnter}
                onMegaMenuLeave={handleMouseLeave}
                onMegaMenuKeyToggle={handleKeyToggle}
              />
              <MobileMenuToggle
                isOpen={isMobileMenuOpen}
                onToggle={() => {
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                  setExpandedMobileItem(null);
                }}
              />
            </div>
          </Container>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <MobileMenu
              expandedMobileItem={expandedMobileItem}
              setExpandedMobileItem={setExpandedMobileItem}
              onClose={() => setIsMobileMenuOpen(false)}
              pathname={pathname}
            />
          )}
        </header>

        {/* Desktop Mega Menu Panel */}
        {activeNavItem !== null && (
          <section
            id="mega-menu"
            aria-label="Expanded navigation menu"
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
            }}
            onMouseLeave={handleMouseLeave}
            className="absolute top-full left-0 hidden lg:block w-full bg-ink border-b border-zinc-800 shadow-2xl animate-in slide-in-from-top-2 fade-in-0 duration-200"
          >
            <Container>
              <div className="grid grid-cols-3 gap-12 py-10 px-4 md:px-6">
                {NAV_ITEMS.map((item) => {
                  if (item.type === "link") return null;

                  return (
                    <div
                      key={item.label}
                      data-menu={item.label}
                      className="flex flex-col gap-4"
                    >
                      <p className="font-sans font-bold text-white text-sm uppercase tracking-tighter">
                        {item.label}
                      </p>
                      <div className="flex flex-col gap-1 border-l border-zinc-800">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setActiveNavItem(null)}
                            className="group flex flex-col px-4 py-3 hover:bg-ink-raised transition-colors"
                          >
                            <span className="font-sans text-sm text-zinc-200 group-hover:text-white transition-colors">
                              {child.label}
                            </span>
                            {child.description && (
                              <span className="font-mono text-xs text-zinc-400 mt-0.5">
                                {child.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Container>
          </section>
        )}
      </div>
    </>
  );
}
