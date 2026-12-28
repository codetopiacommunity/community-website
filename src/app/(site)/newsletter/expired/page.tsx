import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Link Expired · Codetopia Community",
  description: "The verification link you used has expired or is invalid.",
};

export default function ExpiredPage() {
  return (
    <section className="flex-1 flex items-center justify-center py-32 px-4 bg-ink font-mono">
      <div className="max-w-lg w-full text-center space-y-8">
        {/* Error icon (X mark) */}
        <div className="mx-auto w-20 h-20 rounded-full bg-ink-raised border border-zinc-700 flex items-center justify-center">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>

        <h1 className="uppercase tracking-tighter text-4xl md:text-5xl font-bold text-white font-sans">
          Link expired
        </h1>

        <p className="text-zinc-400 text-lg md:text-xl max-w-md mx-auto">
          The verification link you used has expired or is invalid. Please{" "}
          <strong className="text-white">subscribe again</strong> to receive a
          new one. If you already confirmed, you&apos;re subscribed and
          don&apos;t need to do anything else.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            href="/"
            className="uppercase tracking-widest inline-block bg-brand text-black font-bold text-xs px-8 py-4 hover:bg-brand-light transition-colors font-sans"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
