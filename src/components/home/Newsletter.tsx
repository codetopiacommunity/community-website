"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

type SubscribeStatus = "idle" | "loading" | "success" | "error";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<SubscribeStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website");
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage(data.message);
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message ?? "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
      <div>
        <p className="font-sans text-sm font-black text-white uppercase tracking-tighter mb-1">
          The Dispatch
        </p>
        <p className="font-mono text-sm text-zinc-400">
          Get a short email when something new happens in the community.
        </p>
      </div>

      <form className="w-full lg:max-w-md" onSubmit={handleSubmit}>
        {/* Hidden from people. Bots that fill it in get no email sent. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-px w-px opacity-0"
        />
        <div className="flex gap-2">
          <input
            type="email"
            aria-label="Your email"
            placeholder="Your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") {
                setStatus("idle");
                setMessage("");
              }
            }}
            className="min-w-0 flex-1 rounded-none border border-zinc-800 bg-black px-4 py-2.5 font-mono text-sm text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-white"
            required
            disabled={status === "loading"}
          />
          <button
            type="submit"
            className="shrink-0 bg-white px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-widest text-black transition-colors duration-200 hover:bg-zinc-200 disabled:opacity-50"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Subscribing…" : "Subscribe"}
          </button>
        </div>

        <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-400">
          We use your email only for The Dispatch, and you can unsubscribe at
          any time. See our{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            privacy policy
          </Link>
          .
        </p>

        {message && (
          <p
            className={`mt-3 text-sm font-sans ${
              status === "success" ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
