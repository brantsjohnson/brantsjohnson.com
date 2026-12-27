// ============================================
// WHAT THIS FILE DOES (plain English):
// This is the homepage WebSite record for search engines. The url
// matches the canonical tag: the site origin with no trailing slash.
// The @id values stay as they were so the website and person records
// keep the same names.
// ============================================

import { hero } from "@/content/narrative";
import { identity } from "@/content/site-content";

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${identity.siteUrl}/#website`,
  name: identity.fullName,
  url: identity.siteUrl,
  description: hero.description,
  publisher: { "@id": `${identity.siteUrl}/#brant` },
  mainEntity: { "@id": `${identity.siteUrl}/#brant` },
};
