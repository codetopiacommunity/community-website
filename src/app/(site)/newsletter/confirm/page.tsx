import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Confirm subscription · Codetopia Community",
  description: "Confirm your subscription to The Dispatch.",
};

export default async function ConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>;
}) {
  const { token, error } = await searchParams;

  if (!token) {
    return (
      <section className="flex-1 flex items-center justify-center py-32 px-4 bg-ink font-mono">
        <div className="max-w-lg w-full text-center space-y-8">
          <h1 className="uppercase tracking-tighter text-4xl md:text-5xl font-bold text-white font-sans">
            Invalid link
          </h1>
          <p className="text-zinc-400 text-lg max-w-md mx-auto">
            This confirmation link is missing a token. Please check your email
            and try again.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex-1 flex items-center justify-center py-32 px-4 bg-ink font-mono">
      <div className="max-w-lg w-full text-center space-y-8">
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
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
        </div>

        <h1 className="uppercase tracking-tighter text-4xl md:text-5xl font-bold text-white font-sans">
          Confirm subscription
        </h1>

        <p className="text-zinc-400 text-lg max-w-md mx-auto">
          Click the button below to confirm your email address and subscribe to{" "}
          <strong className="text-white">The Dispatch</strong>.
        </p>

        {error && (
          <p role="alert" className="text-red-400 text-sm">
            We couldn&apos;t confirm your subscription just now. Please try
            again.
          </p>
        )}

        <form method="POST" action="/api/newsletter/verify">
          <input type="hidden" name="token" value={token} />
          <button
            type="submit"
            className="uppercase tracking-widest font-sans inline-block bg-brand text-black font-bold text-xs px-8 py-4 hover:bg-brand-light transition-colors cursor-pointer"
          >
            Confirm subscription
          </button>
        </form>
      </div>
    </section>
  );
}
