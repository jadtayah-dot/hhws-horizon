import { cn } from "@/lib/utils";
import type { TabId } from "@/lib/tabs";

type PanelProps = {
  id: TabId;
  labelledBy?: string;
  scheme?: "ink" | "bone";
  className?: string;
  children: React.ReactNode;
};

/** Standard tabpanel wrapper: scheme background, top spacing to clear the floating nav. */
export function Panel({ id, scheme = "ink", className, children }: PanelProps) {
  return (
    <div
      className={cn(
        "px-5 pb-28 pt-28 md:px-8 md:pt-36 print:pt-6",
        scheme === "bone" ? "bg-bone text-ink" : "bg-ink text-bone-text",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </div>
  );
}
