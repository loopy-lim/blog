import { measureRatios } from "@/lib/post-visual";

interface ChangeProps {
  label: string;
  before: string;
  after: string;
}

export function Change({ label, before, after }: ChangeProps) {
  const ratios = measureRatios(before, after);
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
      <div className="mt-2 grid gap-2">
        {levels.map((level) => (
          <div
            key={level.stage}
            className="grid grid-cols-[2.75rem_4.25rem_1fr] items-center gap-2"
          >
            <span className="text-muted text-xs">{level.stage}</span>
            <span
              className={`font-mono text-[0.8125rem] tabular-nums ${level.tone}`}
            >
              {level.value}
            </span>
            {level.ratio !== undefined && (
              <div aria-hidden="true" className="bg-surface-alt h-2">
                <div
                  className={`h-full ${level.bar}`}
                  style={{ width: `${level.ratio * 100}%` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
}
