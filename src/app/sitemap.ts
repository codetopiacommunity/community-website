import type { MetadataRoute } from "next";
import { prisma } from "@/../prisma/prisma";
import { getAllHowtos, howtoHref } from "@/lib/howtos";
import { fetchPortalRecognitions } from "@/lib/portal";
import { getSiteUrl } from "@/lib/site-url";
import { spotlightHandle } from "@/lib/spotlight";

export const revalidate = 3600;

const PAGES = [
  "",
  "/howtos",
  "/events",
  "/articles",
  "/careers",
  "/about",
  "/team",
  "/spotlight",
  "/wall-of-impact",
  "/gallery",
  "/work-with-us",
  "/code-of-conduct",
  "/verify",
  "/privacy",
  "/terms",
];

/** One source being down costs us its links, not the whole sitemap. */
async function paths(load: () => Promise<string[]>): Promise<string[]> {
  try {
    return await load();
  } catch (error) {
    console.error("Sitemap: a source is unavailable", error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const found = await Promise.all([
    paths(async () => (await getAllHowtos()).map(howtoHref)),
    paths(async () =>
      (
        await prisma.spotlight.findMany({ select: { id: true, slug: true } })
      ).map((s) => `/spotlight/${spotlightHandle(s)}`),
    ),
    paths(async () =>
      (await prisma.galleryAlbum.findMany({ select: { slug: true } })).map(
        (a) => `/gallery/${a.slug}`,
      ),
    ),
    paths(async () =>
      (
        await prisma.career.findMany({
          where: { status: "open", expiryDate: { gte: new Date() } },
          select: { slug: true },
        })
      ).flatMap((c) => (c.slug ? [`/careers/${c.slug}`] : [])),
    ),
    paths(async () =>
      (await fetchPortalRecognitions(undefined, 3600)).map(
        (r) => `/wall-of-impact/${r.slug || r.id}`,
      ),
    ),
  ]);

  const { origin } = getSiteUrl();
  return [...PAGES, ...found.flat()].map((path) => ({
    url: `${origin}${path}`,
  }));
}
