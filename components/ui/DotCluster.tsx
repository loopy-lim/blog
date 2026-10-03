export function DotCluster({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 14"
      fill="currentColor"
      className={`dot-cluster text-accent h-3.5 w-5.5 shrink-0 ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="3" cy="3" r="1.75" opacity="0.35" />
      <circle cx="11" cy="3" r="1.75" opacity="0.6" />
      <circle cx="19" cy="3" r="1.75" />
      <circle cx="3" cy="11" r="1.75" opacity="0.35" />
      <circle cx="11" cy="11" r="1.75" opacity="0.6" />
      <circle cx="19" cy="11" r="1.75" />
    </svg>
  );
}
