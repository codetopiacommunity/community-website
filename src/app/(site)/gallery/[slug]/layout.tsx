import type { Metadata } from "next";
import type { ReactNode } from "react";
import { prisma } from "@/../prisma/prisma";

// Here because the page itself is a client component, which cannot set these.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const album = await prisma.galleryAlbum
    .findUnique({ where: { slug }, select: { title: true } })
    .catch(() => null);
  if (!album) return { title: "Gallery · Codetopia Community" };
  return {
    title: `${album.title} · Codetopia Community`,
    description: `Photos from ${album.title}.`,
  };
}

export default function AlbumLayout({ children }: { children: ReactNode }) {
  return children;
}
