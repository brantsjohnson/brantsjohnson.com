// ============================================
// WHAT THIS FILE DOES (plain English):
// Christmas 2026 hub at /family for the printed family QR code.
// Family members land here and pick one of three archive links
// (photos, home videos, Mom's Google Drive) or read the home
// videos guide. The page stays off search engines (noindex).
// ============================================

import type { Metadata } from "next";
import { PageHeader } from "@/components/editorial/PageHeader";
import { pageMetadata } from "@/lib/site/page-metadata";

/** One outbound archive destination shown as a large tap-friendly card. */
type ArchiveLink = {
  title: string;
  description: string;
  href: string;
};

const ARCHIVE_LINKS: ArchiveLink[] = [
  {
    title: "Family Photos",
    description: "Browse 4,224 digitized family photos throughout the years",
    href: "https://photos.app.goo.gl/3ZtMWgx99tZudEmS6",
  },
  {
    title: "Home Videos",
    description: "Watch digitized family VHS home movies",
    href: "https://photos.app.goo.gl/jhGpNEiYGzJZ214U8",
  },
  {
    title: "Mom's Computer (Google Drive)",
    description: "Documents, folders, and extra photos from Mom's computer",
    href: "https://drive.google.com/drive/folders/1qt4DB_QfumVoDI0TD_s_LIYUmBhePHBl?usp=sharing",
  },
];

/** One digitized tape and the scenes listed on the QR insert. */
type HomeVideoTape = {
  title: string;
  fileName: string;
  scenes: string[];
};

const HOME_VIDEO_TAPES: HomeVideoTape[] = [
  {
    title: "1995 Home Movies",
    fileName: "home movies -1995.mov",
    scenes: [
      "Mother's Day",
      "The house",
      "Whistling",
      "Fishing",
      "Jess's birthday",
      "Mom & Nauvoo",
    ],
  },
  {
    title: "Old Vernal House",
    fileName: "old vernal house.mov",
    scenes: [
      "Chicken pox",
      "Jade playing soccer",
      "Jade piano recital",
      "Brant's birthday",
      "Halloween",
      "Trampoline with Chilly",
      "Jess fashion show",
      "Brant soccer",
      "Brant kindergarten",
      "Brant kindergarten graduation",
      "Little League",
    ],
  },
  {
    title: "Jello Wrestling Tape",
    fileName: "jello wrestling.mov",
    scenes: [
      "Dad at Jello Wrestling",
      "Brant's 1st year",
      "Jade playing soccer",
      "Slinkies",
      "Teacher assembly",
      "Jess dance",
      "Backyard bubbles",
      "Cutting pumpkins",
      "Halloween",
      "Jess & Jade piano",
      "Jess's room",
      "Beanie Baby commercial",
      "Glenwood Springs",
      "Brant & Blake",
    ],
  },
  {
    title: "Brant's Play, Program & Interview",
    fileName: "Brant - first play, kindergarten program, and interview.mov",
    scenes: ["King Robert (Brant's first play)", "Kindergarten program", "Brant interview"],
  },
  {
    title: "Jade & Jess's 1st Video",
    fileName: "jade jess home video.mov",
    scenes: ["Jade & Jess's first home video"],
  },
];

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Johnson Family Archive",
    description: "Private Johnson family photos, home videos, and documents for Christmas 2026.",
    path: "/family",
  }),
  robots: { index: false, follow: false },
};

/** Large outbound card: opens the shared album or Drive folder in a new tab. */
function ArchiveCard({ title, description, href }: ArchiveLink) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-[44px] flex-col justify-center gap-2 rounded-[18px] border border-border-subtle bg-surface px-6 py-6 shadow-glass transition-colors duration-[120ms] ease-brand hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:px-8 sm:py-8"
    >
      <span className="font-serif text-h3 text-ink group-hover:text-accent-deep">{title}</span>
      <span className="text-body leading-relaxed text-text-secondary">{description}</span>
      <span className="text-caption font-semibold text-accent-deep">Open in a new tab</span>
    </a>
  );
}

export default function FamilyPage() {
  return (
    <>
      <PageHeader
        id="family-archive"
        label="Johnson family"
        title="Johnson Family Archive"
        lead="Merry Christmas! Pick where you'd like to start below."
      />

      <div className="shell pb-20">
        <nav aria-label="Family archive links" className="grid gap-4 sm:gap-5">
          {ARCHIVE_LINKS.map((link) => (
            <ArchiveCard key={link.href} {...link} />
          ))}
        </nav>

        <section
          aria-labelledby="home-videos-guide-title"
          className="mt-14 border-t border-border-subtle py-14 md:mt-16 md:py-20"
        >
          <h2 id="home-videos-guide-title" className="font-serif text-h2 text-ink">
            Home Videos Guide
          </h2>
          <p className="mt-4 max-w-reading text-body leading-relaxed text-text-secondary">
            Five tapes were digitized. Each row is the file name in the Home Videos album and what you will find on it.
          </p>

          <ul className="mt-10 flex flex-col gap-10">
            {HOME_VIDEO_TAPES.map((tape) => (
              <li key={tape.fileName}>
                <h3 className="font-serif text-h3 text-ink">{tape.title}</h3>
                <p className="mt-2 text-caption text-text-secondary">
                  <span className="font-semibold text-ink">File:</span> {tape.fileName}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-body leading-relaxed text-text-secondary">
                  {tape.scenes.map((scene) => (
                    <li key={scene}>{scene}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}