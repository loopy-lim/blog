import { measureRatios } from "@/lib/post-visual";

interface ChangeProps {
  label: string;
  before: string;
  after: string;
  size?: "row" | "tile";
}

const scale = {
  row: {
    gap: "gap-1.5",
    line: "grid grid-cols-[2.75rem_4.25rem_1fr] items-center gap-x-2",
    value: "text-[0.8125rem] font-mono",
    track: "h-2",
  },
  tile: {
    gap: "gap-3",
    line: "grid grid-cols-[2.75rem_1fr] items-baseline gap-x-3",
    value: "text-xl font-bold tracking-tight sm:text-2xl",
    track: "h-3",
  },
} as const;

export function Change({
  label,
  before,
  after,
  size = "row",
}: ChangeProps) {
  const ratios = measureRatios(before, after);
  const s = scale[size];
  const levels = [
    {
      stage: "변경 전",
      value: before,
      ratio: ratios?.beforeRatio,
      bar: "chart-hatch",
      tone: "text-muted",
    },
    {
      stage: "변경 후",
      value: after,
      ratio: ratios?.afterRatio,
      bar: "bg-accent",
      tone: "text-accent",
    },
  ];
  return (
    <figure aria-label={`${label} ${before}에서 ${after}로`}>
      <figcaption className="text-muted text-xs">{label}</figcaption>
      <div className={`mt-2 grid ${s.gap}`}>
        {levels.map((level) => (
          <div key={level.stage}>
            <p className={s.line}>
              <span className="text-muted text-xs">{level.stage}</span>
              <span className={`tabular-nums ${s.value} ${level.tone}`}>
                {level.value}
              </span>
            </p>
            <div
              aria-hidden="true"
              className={`bg-surface-alt mt-1.5 w-full ${s.track}`}
            >
              {level.ratio !== undefined && (
                <div
                  className={`h-full ${level.bar}`}
                  style={{ width: `${level.ratio * 100}%` }}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
