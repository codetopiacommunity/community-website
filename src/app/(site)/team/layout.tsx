import type { Metadata } from "next";
import type { ReactNode } from "react";

// Here because the page itself is a client component, which cannot set these.
export const metadata: Metadata = {
  title: "The team · Codetopia Community",
  description: "The people who run Codetopia Community.",
};

export default function TeamLayout({ children }: { children: ReactNode }) {
  return children;
}
