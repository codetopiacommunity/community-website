import matter from "gray-matter";

const REPO = "codetopiacommunity/community-howtos";
const TREE_URL = `https://api.github.com/repos/${REPO}/git/trees/HEAD?recursive=1`;
const RAW_URL = `https://raw.githubusercontent.com/${REPO}/HEAD`;

export interface HowtoMeta {
  title: string;
  description?: string;
  date?: string;
  author?: string;
}

export interface HowtoSummary {
  /** URL slug: the file name without its number, e.g. "help-out". */
  slug: string;
  /** File name without ".mdx", e.g. "02-help-out". The number sets the order. */
  file: string;
  /** Folder name in the repo, e.g. "Getting-Started". */
  category: string;
  /** URL segment for the folder, e.g. "getting-started". */
  categorySlug: string;
  /** Estimated reading time in minutes. */
  minutes: number;
  meta: HowtoMeta;
}

/** "02-help-out" -> "help-out". */
export function cleanSlug(file: string): string {
  return file.replace(/^\d+-/, "");
}

export function howtoHref(howto: Pick<HowtoSummary, "categorySlug" | "slug">) {
  return `/howtos/${howto.categorySlug}/${howto.slug}`;
}

/**
 * GitHub allows 60 API calls an hour without a token, shared by the whole
 * site. So the API is asked one question, "what files are there?", and the
 * files themselves come from GitHub's raw host, which that limit leaves alone.
 */
const REVALIDATE_SECONDS = 300;

async function listFiles(): Promise<string[]> {
  const request = (headers: Record<string, string> = {}) =>
    fetch(TREE_URL, {
      headers: { Accept: "application/vnd.github+json", ...headers },
      next: { revalidate: REVALIDATE_SECONDS },
    });

  // Optional: a token raises the limit to 5,000 an hour. A rejected one would
  // otherwise take every guide down, so fall back to asking without it.
  const token = process.env.GITHUB_TOKEN;
  let res = await request(token ? { Authorization: `Bearer ${token}` } : {});
  if (res.status === 401 && token) {
    console.error("GITHUB_TOKEN was rejected. Loading guides without it.");
    res = await request();
  }
  if (!res.ok) {
    console.error(`Howtos: GitHub answered ${res.status} for the file list`);
    // On the live site, fail the refresh so Next.js keeps serving the last
    // good page. An empty list would replace every guide with nothing.
    const isLive =
      process.env.NODE_ENV === "production" &&
      process.env.NEXT_PHASE !== "phase-production-build";
    if (isLive) throw new Error("Could not list the guides on GitHub");
    return [];
  }
  const data: { tree?: { path: string; type: string }[] } = await res.json();
  return (data.tree ?? [])
    .filter((item) => item.type === "blob")
    .map((item) => item.path);
}

async function readFile(path: string): Promise<string | null> {
  const res = await fetch(`${RAW_URL}/${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  return res.ok ? res.text() : null;
}

export interface HowtoCategory {
  /** Folder name in the repo, e.g. "Getting-Started". */
  name: string;
  /** Shown as the section heading, e.g. "Getting started". */
  title: string;
  /** One line under the heading, so newcomers know where to look. */
  description?: string;
  /** Position on the page: 1 comes first. */
  order: number;
}

/**
 * Every category folder, in page order. A folder can hold a `_category.md`
 * whose frontmatter gives its title, description and order. Folders without
 * one use their name as the title and come after the rest, A to Z.
 */
export async function getCategoryInfo(): Promise<HowtoCategory[]> {
  const files = await listFiles();
  const folders = [
    ...new Set(
      files
        .filter((path) => path.includes("/") && !path.startsWith("."))
        .map((path) => path.split("/")[0]),
    ),
  ];

  const categories = await Promise.all(
    folders.map(async (name) => {
      const path = `${name}/_category.md`;
      const file = files.includes(path) ? await readFile(path) : null;
      const meta = file ? matter(file).data : {};
      return {
        name,
        title:
          typeof meta.title === "string" ? meta.title : name.replace(/-/g, " "),
        description:
          typeof meta.description === "string" ? meta.description : undefined,
        order:
          typeof meta.order === "number"
            ? meta.order
            : Number.POSITIVE_INFINITY,
      };
    }),
  );

  return categories.sort(
    (a, b) => a.order - b.order || a.name.localeCompare(b.name),
  );
}

export async function getCategories(): Promise<string[]> {
  return (await getCategoryInfo()).map((c) => c.name);
}

export async function getHowtosByCategory(
  category: string,
): Promise<HowtoSummary[]> {
  const prefix = `${category}/`;
  const names = (await listFiles())
    .filter((path) => path.startsWith(prefix) && path.endsWith(".mdx"))
    .map((path) => path.slice(prefix.length, -".mdx".length))
    .filter((name) => !name.includes("/"));

  const results = await Promise.all(
    names.map(async (name) => {
      const raw = await getHowtoRaw(category, name);
      if (!raw) return null;
      const { data: meta, content } = matter(raw);
      return {
        minutes: estimateReadingTime(content),
        slug: cleanSlug(name),
        file: name,
        category,
        categorySlug: category.toLowerCase(),
        meta: meta as HowtoMeta,
      };
    }),
  );

  return (results.filter(Boolean) as HowtoSummary[]).sort((a, b) =>
    a.file.localeCompare(b.file),
  );
}

// Guides whose name changed, mapped both ways so a link works before and
// after the rename reaches the howtos repo.
const RENAMED_PAIRS: [string, string][] = [
  ["make-your-first-contribution", "help-out"],
  ["your-first-fix", "your-first-pull-request"],
];
const RENAMED_GUIDES: Record<string, string[]> = {};
for (const [oldName, newName] of RENAMED_PAIRS) {
  RENAMED_GUIDES[oldName] = [newName];
  RENAMED_GUIDES[newName] = [oldName];
}

/**
 * Finds the guide behind a URL. Accepts the clean form
 * (/howtos/contributing/help-out) and older ones: any letter case, and the
 * file name with its number (/howtos/Contributing/02-help-out). The caller
 * redirects to `howtoHref(result)` when the URL is not already that.
 */
export async function resolveHowto(
  categoryParam: string,
  slugParam: string,
): Promise<HowtoSummary | null> {
  const categories = await getCategories();
  const category = categories.find(
    (c) => c.toLowerCase() === categoryParam.toLowerCase(),
  );
  if (!category) return null;
  const wanted = cleanSlug(slugParam.toLowerCase());
  const howtos = await getHowtosByCategory(category);
  const names = new Set([wanted, ...(RENAMED_GUIDES[wanted] ?? [])]);
  return howtos.find((h) => names.has(h.slug.toLowerCase())) ?? null;
}

export async function getAllHowtos(): Promise<HowtoSummary[]> {
  const categories = await getCategories();
  const nested = await Promise.all(categories.map(getHowtosByCategory));
  return nested.flat();
}

export async function getHowtosIntro(): Promise<string> {
  return (await readFile("README.md")) ?? "";
}

export async function getHowtoRaw(
  category: string,
  slug: string,
): Promise<string | null> {
  return readFile(`${category}/${slug}.mdx`);
}

/**
 * Splits the howtos README at "## How this started". What comes before is
 * the /howtos intro; the rest (the people who started the guides, and how to
 * fix a mistake) is the /howtos/about page. `creditedTo` is the group named
 * there, like "June to July 2026 intern cohort".
 */
export function splitReadme(readme: string) {
  const cut = readme.search(/^## How this started/m);
  if (cut === -1) return { intro: readme, about: "", creditedTo: "" };
  const about = readme.slice(cut);
  const creditedTo = about.match(/by the ([^,.]+? intern cohort)/)?.[1] ?? "";
  return { intro: readme.slice(0, cut), about, creditedTo };
}

/**
 * Guides duplicate their frontmatter title as a leading H1 in the body.
 * The page already renders the title from frontmatter, so drop the
 * redundant heading to avoid showing it twice.
 */
export function stripLeadingH1(markdown: string): string {
  return markdown.replace(/^\s*#\s+.+\n+/, "");
}

const WORDS_PER_MINUTE = 200;

/**
 * Rough word-count estimate off the raw markdown body, stripping code
 * fences/inline code/links so dense snippets don't inflate the count.
 */
export function estimateReadingTime(markdown: string): number {
  const stripped = markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]*`/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~`-]/g, "");

  const words = stripped.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
