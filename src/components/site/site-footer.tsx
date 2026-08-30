"use client";

import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/content";
import type { TabId } from "@/lib/tabs";

export function SiteFooter({ onNavigate }: { onNavigate: (id: TabId) => void }) {
  return (
    <footer className="border-t border-ink-line bg-ink px-5 py-16 text-bone-text md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-label text-xs text-brass">{SITE.series}</p>
          <p className="font-display mt-4 max-w-md text-2xl leading-snug text-bone">
            {SITE.title}
          </p>
          <p className="mt-4 text-sm text-bone-muted">
            17–18 January 2027 · Hamad Bin Khalifa University, Education City, Doha
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="font-label text-[11px] text-bone-muted">Contact</p>
          <p className="mt-3 text-sm text-bone-text/85">
            <a
              href="mailto:flagship_horizon@hbku.edu.qa"
              data-cursor="link"
              className="text-brass-light underline decoration-brass/40 underline-offset-4 transition-colors hover:text-brass"
            >
              flagship_horizon@hbku.edu.qa
            </a>
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="font-label text-[11px] text-bone-muted">Get involved</p>
          <button
            type="button"
            onClick={() => onNavigate("nominate")}
            data-cursor="link"
            className="group mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-bone transition-colors hover:text-brass-light"
          >
            Nominate a speaker
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-2 border-t border-ink-line pt-6 text-xs text-bone-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Hamad Bin Khalifa University · Horizon Hub Workshop Series</p>
        <p>Concept-note website · Placeholders confirmed before launch</p>
      </div>
    </footer>
  );
}
