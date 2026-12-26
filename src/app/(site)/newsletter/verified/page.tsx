import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Email Verified · Codetopia Community",
  description: "Your subscription to The Dispatch is confirmed.",
};

export default function VerifiedPage() {
  return (
    <section className="flex-1 flex items-center justify-center py-32 px-4 bg-ink font-mono">
      <div className="max-w-lg w-full text-center space-y-8">
        {/* Checkmark icon */}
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
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>

        <h1 className="uppercase tracking-tighter text-4xl md:text-5xl font-bold text-white font-sans">
          YOU&apos;RE VERIFIED
        </h1>

        <p className="text-zinc-400 text-lg md:text-xl max-w-md mx-auto">
          Your email has been confirmed. You&apos;re now subscribed to{" "}
          <strong className="text-white">The Dispatch</strong>. Check your inbox
          for a welcome email.
        </p>

        <Link
          href="/"
          className="uppercase tracking-widest font-sans inline-block bg-brand text-black font-bold text-xs px-8 py-4 hover:bg-brand-light transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
