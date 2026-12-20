"use client";

import { ChevronDown } from "lucide-react";

type Props = {
  shown:    number;   // how many cards are currently visible
  total:    number;   // how many match the filters
  step:     number;   // how many more each click adds
  onLoadMore: () => void;
};

export default function ProgramLoadMore({ shown, total, step, onLoadMore }: Props) {
  if (total === 0) return null;
  const visible   = Math.min(shown, total);
  const remaining = total - visible;
  const next      = Math.min(step, remaining);

  return (
    <div className="mt-10 flex flex-col items-center gap-3">
      <p className="text-sm text-navy/60">
        Showing <span className="font-semibold text-navy">{visible.toLocaleString("en-US")}</span> of{" "}
        <span className="font-semibold text-navy">{total.toLocaleString("en-US")}</span> programs
      </p>

      <div className="w-48 h-1.5 rounded-full bg-border overflow-hidden" aria-hidden>
        <div className="h-full bg-gold transition-all" style={{ width: `${(visible / total) * 100}%` }} />
      </div>

      {remaining > 0 && (
        <button
          type="button"
          onClick={onLoadMore}
          className="flex items-center gap-2 px-8 py-3 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-sm shadow-md transition-all hover:-translate-y-0.5"
        >
          Load {next} more <ChevronDown size={16} />
        </button>
      )}
    </div>
  );
}
