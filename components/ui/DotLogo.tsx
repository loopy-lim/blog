export function DotLogo({ className = "size-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
      data-brand="dot"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32 16a16 16 0 1 1-32 0 16 16 0 1 1 32 0ZM28 23a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"
      />
    </svg>
  );
}
