import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { SITE_URL, portfolioStructuredData } from "@/lib/portfolio-seo";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { LINKS } from "@/data/portfolio";

describe("Portfolio search rules", () => {
  it("uses the approved www domain as the public identity", () => {
    expect(SITE_URL).toBe("https://www.nirdipsijapati.com.np/");
    expect(portfolioStructuredData["@graph"].every((node) => node.url === SITE_URL)).toBe(true);
  });

  it("includes the public homepage but not the sitemap endpoint", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual(["/", "/ioe-1st-semester-guide"]);
  });

  it("does not invent a modification date without a page timestamp", () => {
    const xml = sitemapXML(SITE_URL, [{ path: "/" }]);
    expect(xml).toContain("<loc>https://www.nirdipsijapati.com.np/</loc>");
    expect(xml).not.toContain("<lastmod>");
  });

  it("keeps schema profile links limited to existing public profiles", () => {
    const person = portfolioStructuredData["@graph"].find((node) => node["@type"] === "Person");
    expect(person?.sameAs).toEqual([LINKS.linkedin, LINKS.github]);
  });
});