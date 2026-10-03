import { PostImage } from "./PostImage";
import { getMetricPreview } from "@/lib/post-visual";
import { DotMatrixLogo } from "@/components/ui/DotMatrixLogo";

export function PostVisual({ title, src }: { title: string; src?: string }) {
  if (src) return <PostImage key={src} src={src} eager />;
  const metric = getMetricPreview(title);
  return (
    <div
      className="post-visual bg-surface-alt text-foreground relative flex h-full items-center justify-center overflow-hidden px-6 py-6 sm:px-8"
      aria-hidden="true"
    >
      {metric ? (
        <div className="relative w-full">
          <p className="text-muted mb-3 font-mono text-xs tracking-wide">
            FROM THE NOTE
          </p>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-bold tracking-tight tabular-nums">
            <span className="text-muted text-base font-normal">
              {metric.before} →
            </span>
            <span className="text-2xl sm:text-3xl">{metric.after}</span>
          </div>
          <div className="mt-4 space-y-1.5">
            <div
              className="bg-border h-1.5 rounded-sm"
              style={{ width: `${metric.beforeRatio * 100}%` }}
            />
            <div
              className="bg-accent h-1.5 rounded-sm"
              style={{ width: `${metric.afterRatio * 100}%` }}
            />
          </div>
        </div>
      ) : (
        <DotMatrixLogo className="text-accent relative size-24" />
      )}
    </div>
  );
}
