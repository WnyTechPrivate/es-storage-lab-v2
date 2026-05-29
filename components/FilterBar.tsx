"use client";

import type {
  IndexMode, SourceOpt, Codec, ParseType, SrcType,
} from "@/lib/types";

export interface FilterState {
  index_mode:  IndexMode[];
  _source:     SourceOpt[];
  codec:       Codec[];
  parse_type:  ParseType[];
  source_type: SrcType[];
}

interface Props {
  value: FilterState;
  onChange: (next: FilterState) => void;
}

const OPTS = {
  index_mode:  ["tsds_def", "tsds_iof", "logsdb", "standard"] as IndexMode[],
  _source:     ["syn", "str"] as SourceOpt[],
  codec:       ["lz4", "zstd"] as Codec[],
  parse_type:  ["oo", "po", "oap"] as ParseType[],
  source_type: ["firewall", "service", "metric"] as SrcType[],
};

const LABELS: Record<keyof FilterState, string> = {
  index_mode:  "index mode",
  _source:     "_source",
  codec:       "codec",
  parse_type:  "parse",
  source_type: "source",
};

function toggle<T>(arr: T[], v: T): T[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export default function FilterBar({ value, onChange }: Props) {
  const reset = () => onChange({
    index_mode: [], _source: [], codec: [], parse_type: [], source_type: [],
  });

  const anyActive = (Object.keys(OPTS) as (keyof FilterState)[]).some(
    (k) => value[k].length > 0
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-wider uppercase text-white/60">
          필터
        </h2>
        {anyActive && (
          <button
            onClick={reset}
            className="text-xs px-2 py-1 rounded bg-white/10 hover:bg-white/20"
          >
            모두 해제
          </button>
        )}
      </div>

      {(Object.keys(OPTS) as (keyof FilterState)[]).map((axis) => (
        <div key={axis} className="flex items-center gap-2 flex-wrap">
          <div className="w-24 text-xs text-white/50">{LABELS[axis]}</div>
          {OPTS[axis].map((opt) => {
            const active = (value[axis] as string[]).includes(opt);
            return (
              <button
                key={opt}
                onClick={() => onChange({
                  ...value,
                  [axis]: toggle(value[axis] as never[], opt as never),
                } as FilterState)}
                className={
                  "px-3 py-1 text-xs rounded-full border " +
                  (active
                    ? "bg-emerald-400/20 border-emerald-400 text-emerald-200"
                    : "border-white/15 hover:bg-white/10 text-white/70")
                }
              >
                {opt}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
