// ============================================
// WHAT THIS FILE DOES (plain English):
// Permanent landing page for the printed Christmas family QR code at
// /family. Set FAMILY_ALBUM_URL to the shared album link when it is
// ready; visitors then redirect straight there. While it is null, a
// short holding page explains the album is still being prepared.
// ============================================

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { pageMetadata } from "@/lib/site/page-metadata";

/** Set to the shared photo album URL when ready; null shows the holding page. */
const FAMILY_ALBUM_URL: string | null = null;

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Family Photos & Videos",
    description: "A private family photo and video album for the Johnson family.",
    path: "/family",
  }),
  robots: { index: false, follow: false },
};

export default function FamilyPage() {
  if (FAMILY_ALBUM_URL !== null) {
    redirect(FAMILY_ALBUM_URL);
  }

  return (
    <div className="shell flex min-h-[min(70dvh,32rem)] items-center justify-center py-12 pb-20 md:py-16">
      <article className="w-full max-w-md rounded-[18px] border border-border-subtle bg-surface px-6 py-10 text-center shadow-glass sm:px-10 sm:py-12">
        <p className="text-caption font-semibold uppercase tracking-wide text-accent-deep">Johnson family</p>
        <h1 className="mt-3 font-serif text-h2 text-ink">Family Photos & Videos</h1>
        <p className="mt-6 text-body leading-relaxed text-text-secondary">
          Merry Christmas! I&apos;m still finishing up digitizing all our family photos and videos. Scan this QR code
          again soon and it will take you straight to the shared album.
        </p>
      </article>
    </div>
  );
}