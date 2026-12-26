import { Container } from "@/components/layout/Container";
import { sections } from "./data";

export default function PrivacyPage() {
  return (
    <div className="flex-1 bg-background text-foreground min-h-screen">
      {/* Hero */}
      <section className="w-full pt-32 pb-16 bg-background">
        <Container className="px-4">
          <div className="px-2">
            <h1 className="uppercase tracking-tighter text-4xl md:text-6xl font-bold mb-6 leading-tight font-sans">
              Privacy policy
            </h1>
            <p className="text-muted-foreground font-mono text-sm">
              Last updated: April 2026
            </p>
          </div>
        </Container>
      </section>

      {/* Sections */}
      <section className="pb-32">
        <Container className="px-4">
          <div className="flex flex-col gap-px bg-foreground/15">
            {sections.map((s) => (
              <div
                key={s.title}
                className="bg-background p-8 md:p-12 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 md:gap-16"
              >
                <p className="uppercase tracking-tight text-foreground font-bold text-lg font-sans">
                  {s.title}
                </p>
                <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
            {/* Contact */}
            <div className="bg-background p-8 md:p-12 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 md:gap-16">
              <p className="uppercase tracking-tight text-foreground font-bold text-lg font-sans">
                Contact
              </p>
              <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                For any privacy-related questions or requests, email us at{" "}
                <a
                  href="mailto:hello@codetopia.org"
                  className="text-foreground underline underline-offset-4"
                >
                  hello@codetopia.org
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
