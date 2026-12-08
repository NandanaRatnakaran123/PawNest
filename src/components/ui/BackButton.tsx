"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

/** Returns to the previous page on this site, or to `fallback` if there is none. */
export function BackButton({ fallback }: { fallback: "/services" | "/" }) {
  const router = useRouter();

  function onClick(event: MouseEvent) {
    // Leave "open in new tab" clicks to the browser.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    // `navigation.canGoBack` only counts earlier pages from this site.
    const { navigation } = window as Window & { navigation?: { canGoBack: boolean } };
    if (!navigation?.canGoBack) return;
    event.preventDefault();
    router.back();
  }

  return (
    <Link
      href={fallback}
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-brand shadow-sm hover:bg-brand-soft"
    >
      <span aria-hidden="true">←</span> Back
    </Link>
  );
}
