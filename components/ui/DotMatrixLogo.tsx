// Inset the opening slightly so the DOT silhouette stays closed on a point grid.
const points = Array.from({ length: 256 }, (_, index) => ({
  x: ((index % 16) + 0.5) * 2,
  y: (Math.floor(index / 16) + 0.5) * 2,
})).filter(
  ({ x, y }) =>
    Math.hypot(x - 16, y - 16) <= 15.8 && Math.hypot(x - 22, y - 22) >= 4.75,
);

export function DotMatrixLogo({
  className = "size-12",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
      focusable="false"
      data-brand="dot-matrix"
    >
      {points.map((point, index) => (
        <circle key={index} cx={point.x} cy={point.y} r="0.55" />
      ))}
    </svg>
  );
}
