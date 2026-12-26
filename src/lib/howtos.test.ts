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
  vi.restoreAllMocks();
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

  const tokensSent = () =>
    vi
      .mocked(fetch)
      .mock.calls.filter(([url]) => String(url).includes("api.github.com"))
      .map(([, init]) => new Headers(init?.headers).get("authorization"));

  it("sends the token when one is set, and none otherwise", async () => {
    vi.stubEnv("GITHUB_TOKEN", "secret");
    await getCategoryInfo();
    vi.stubEnv("GITHUB_TOKEN", "");
    await getCategoryInfo();
    expect(tokensSent()).toEqual(["Bearer secret", null]);
  });

  it("retries without the token when GitHub rejects it", async () => {
    vi.stubEnv("GITHUB_TOKEN", "expired");
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockResolvedValueOnce(new Response("", { status: 401 }));
    await expect(getCategoryInfo()).resolves.toHaveLength(3);
    expect(tokensSent()).toEqual(["Bearer expired", null]);
    expect(logged.mock.calls.flat().join()).not.toContain("expired");
  });

  it("does not retry when the limit is used up", async () => {
    vi.stubEnv("GITHUB_TOKEN", "secret");
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockResolvedValueOnce(new Response("", { status: 403 }));
    await expect(getCategoryInfo()).resolves.toEqual([]);
    expect(tokensSent()).toHaveLength(1);
  });
});
