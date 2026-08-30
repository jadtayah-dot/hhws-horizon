/** Primary navigation tabs — order is the brief's nav order (§0). */
export const TABS = [
  { id: "overview", label: "Overview", index: "01" },
  { id: "about", label: "About the Workshop", short: "About", index: "02" },
  { id: "organizers", label: "Organizers & Partners", short: "Organizers", index: "03" },
  { id: "agenda", label: "Agenda", index: "04" },
  { id: "speakers", label: "Speakers", index: "05" },
  { id: "horizon-2025", label: "Horizon 2025", index: "06" },
  { id: "nominate", label: "Nominate a Speaker", short: "Nominate", index: "07" },
  { id: "practical", label: "Practical Information", short: "Practical", index: "08" },
] as const;

export type TabId = (typeof TABS)[number]["id"];

export const DEFAULT_TAB: TabId = "overview";

export function isTabId(value: string): value is TabId {
  return TABS.some((t) => t.id === value);
}
