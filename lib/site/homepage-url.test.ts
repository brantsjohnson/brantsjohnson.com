// ============================================
// WHAT THIS FILE DOES (plain English):
// Checks that the homepage is named the same way everywhere search
// tools look: the sitemap, the canonical tag, the share URL, and the
// WebSite record. Next.js writes the homepage canonical with no
// trailing slash, so these other copies must match that. Other pages
// also stay without a trailing slash. The website and person @id
// values keep their existing names.
// ============================================

import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveAbsoluteUrlWithPathname } from "next/dist/lib/metadata/resolvers/resolve-url.js";
import sitemap from "../../app/sitemap";
import { identity } from "../../content/site-content";
import { websiteJsonLd } from "./home-jsonld";
import { pageMetadata } from "./page-metadata";
import { imagePages, imageSitemapXml, pageUrl } from "./sitemap-data";

const homepage = identity.siteUrl;
const metadataBase = new URL(homepage);
const metadataContext = { trailingSlash: false, pathname: "/", isStandaloneMode: false };

// THIS SECTION DOES: ask Next.js how it writes a relative metadata path,
// the same way it writes the live canonical and og:url tags.
function emittedMetadataUrl(path: string): string {
  return resolveAbsoluteUrlWithPathname(path, metadataBase, metadataContext);
}

test("homepage sitemap, canonical, share URL, and WebSite.url use the same address", async () => {
  const entries = await sitemap();
  const home = entries.find((entry) => entry.url === homepage || entry.url === `${homepage}/`);
  const metadata = pageMetadata({
    title: "Brant S. Johnson | Good things deserve to happen.",
    description: "Homepage",
    path: "/",
  });
  const canonicalPath = typeof metadata.alternates?.canonical === "string" ? metadata.alternates.canonical : "";
  const sharePath = typeof metadata.openGraph?.url === "string" ? metadata.openGraph.url : "";

  assert.equal(home?.url, homepage);
  assert.equal(pageUrl(homepage, "/"), homepage);
  assert.equal(canonicalPath, "/");
  assert.equal(sharePath, "/");
  assert.equal(emittedMetadataUrl(canonicalPath), homepage);
  assert.equal(emittedMetadataUrl(sharePath), homepage);
  assert.equal(websiteJsonLd.url, homepage);
  assert.equal(websiteJsonLd.url, home?.url);
  assert.equal(websiteJsonLd.url, emittedMetadataUrl("/"));
  assert.equal(websiteJsonLd["@id"], `${homepage}/#website`);
  assert.equal(websiteJsonLd.publisher["@id"], `${homepage}/#brant`);
  assert.equal(websiteJsonLd.mainEntity["@id"], `${homepage}/#brant`);
});

test("non-root sitemap entries have no trailing slash", async () => {
  const entries = await sitemap();
  assert.ok(entries.length > 1);
  for (const entry of entries) {
    if (entry.url === homepage) continue;
    assert.equal(entry.url.endsWith("/"), false, entry.url);
    assert.equal(entry.url.startsWith(`${homepage}/`), true, entry.url);
  }
});

test("the image sitemap names the homepage the same way", () => {
  const xml = imageSitemapXml(homepage, imagePages());
  assert.match(xml, new RegExp(`<loc>${homepage.replace(/\./g, "\\.")}</loc>`));
  assert.doesNotMatch(xml, new RegExp(`<loc>${homepage.replace(/\./g, "\\.")}/</loc>`));
});
