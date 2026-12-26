/** The site's public origin, without a trailing slash, for links in emails and redirects. */
export function getBaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3001";
  return url.replace(/\/+$/, "");
}

const DEFAULT_SITE_URL = "https://community.codetopia.org";

/** The live site's address, for share images, the sitemap and search engines.
 * Falls back rather than crashing every page if the env value is malformed. */
export function getSiteUrl(): URL {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL);
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
}
