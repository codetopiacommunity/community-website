import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getAllHowtos,
  getCategoryInfo,
  howtoHref,
  resolveHowto,
} from "./howtos";

const FILES: Record<string, string> = {
  "README.md": "# Guides",
  "Getting-Started/_category.md":
    "---\ntitle: Getting started\norder: 1\n---\n",
  "Getting-Started/01-join-the-community.mdx":
    "---\ntitle: Join the community\n---\nHello",
  "Getting-Started/02-discord-guide.mdx": "---\ntitle: Discord\n---\nHello",
  "Contributing/01-help-out.mdx": "---\ntitle: Help out\n---\nHello",
  "images/Contributing/fork.jpg": "",
};

const fetchMock = vi.fn(async (url: string) => {
  if (url.startsWith("https://api.github.com/")) {
    return Response.json({
      tree: Object.keys(FILES).map((path) => ({ path, type: "blob" })),
    });
  }
  const file = FILES[url.split("/HEAD/")[1]];
  return new Response(file ?? "", { status: file === undefined ? 404 : 200 });
});

beforeEach(() => vi.stubGlobal("fetch", fetchMock));
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockClear();
});

describe("howtos", () => {
  it("lists the guides with clean addresses", async () => {
    const hrefs = (await getAllHowtos()).map(howtoHref);
    expect(hrefs.sort()).toEqual([
      "/howtos/contributing/help-out",
      "/howtos/getting-started/discord-guide",
      "/howtos/getting-started/join-the-community",
    ]);
  });

  it("puts categories in the order they ask for", async () => {
    const [first] = await getCategoryInfo();
    expect(first).toMatchObject({ name: "Getting-Started", order: 1 });
  });

  it("finds a guide by its older address", async () => {
    const howto = await resolveHowto("Contributing", "01-help-out");
    expect(howto?.meta.title).toBe("Help out");
  });

  it("only spends GitHub API calls on the file list", async () => {
    await getAllHowtos();
    const api = new Set(
      fetchMock.mock.calls
        .map(([url]) => url)
        .filter((u) => u.includes("api.")),
    );
    expect(api.size).toBe(1);
  });

  it("fails rather than emptying the page when GitHub refuses", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockResolvedValueOnce(new Response("", { status: 403 }));
    await expect(getAllHowtos()).rejects.toThrow();
  });
});
