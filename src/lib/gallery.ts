import manifestJson from "../../public/images/horizon-2025/manifest.json";

export type GalleryPhoto = {
  src: string;
  fallback: string;
  day: "day-1" | "day-2";
  dayLabel: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const GALLERY: GalleryPhoto[] = manifestJson as unknown as GalleryPhoto[];

export const GALLERY_FILTERS = [
  { id: "all", label: "All" },
  { id: "day-1", label: "Day 1" },
  { id: "day-2", label: "Day 2" },
] as const;

export type GalleryFilterId = (typeof GALLERY_FILTERS)[number]["id"];
