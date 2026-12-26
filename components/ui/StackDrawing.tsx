export function StackDrawing() {
  return (
    <svg
      className="text-accent w-full sm:col-start-2 sm:row-span-2 sm:row-start-1"
      viewBox="0 0 320 280"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="stack-grid"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="7"
            cy="7"
            r="1"
            fill="currentColor"
            stroke="none"
            opacity=".26"
          />
        </pattern>
        <pattern
          id="stack-hatch"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 5 5 0" strokeWidth="1" />
        </pattern>
        <path id="board" d="M48 0 160-56 272 0 160 56Z" />
        <path id="edge" d="M48 0v8l112 56 112-56V0L160 56Z" />
        <path id="pin" d="M0 0v7l-8 4" />
      </defs>
      <path fill="url(#stack-grid)" stroke="none" d="M0 0h320v280H0z" />
      <g transform="translate(0 196)">
        <g strokeWidth="2.5">
          {Array.from({ length: 13 }, (_, i) => (
            <g key={i} transform={`translate(${56 + i * 8} ${12 + i * 4})`}>
              <use href="#pin" />
              <use
                href="#pin"
                transform={`translate(${208 - i * 16} 0) scale(-1 1)`}
              />
            </g>
          ))}
        </g>
        <use href="#edge" fill="currentColor" />
        <use href="#board" fill="var(--background)" />
        <use href="#board" fill="url(#stack-hatch)" />
        <path d="m83 0 77-38 77 38-77 38Z" fill="currentColor" />
      </g>
      <path strokeDasharray="3 5" d="M48 72v124M272 72v124M160 128v124" />
      <g transform="translate(0 134)">
        <use href="#edge" fill="var(--background)" />
        <use href="#edge" fill="url(#stack-hatch)" />
        <use href="#board" fill="var(--background)" />
        <g transform="matrix(1 .5 -1 .5 160 -56)" strokeWidth="2">
          <path d="M16 30h28l12 12h39M16 42h20l12 12h28l12 12h10M16 54h12l12 12h20l12 12h24M16 66h6l12 12h12l12 12h20" />
          <g fill="currentColor">
            <circle cx="16" cy="54" r="3" />
            <circle cx="16" cy="66" r="3" />
            <circle cx="78" cy="90" r="3" />
            <circle cx="96" cy="78" r="3" />
          </g>
        </g>
      </g>
      <g transform="translate(0 72)">
        <use href="#edge" fill="var(--background)" />
        <use href="#board" fill="var(--background)" />
        <g transform="matrix(1 .5 -1 .5 160 -56)" strokeWidth="2">
          <path d="M0 19h112M63 48h31M63 58h22M63 68h26M63 78h15" />
          <g fill="currentColor" stroke="none">
            <circle cx="10" cy="10" r="3" />
            <circle cx="20" cy="10" r="3" />
            <circle cx="30" cy="10" r="3" />
            <path
              fillRule="evenodd"
              d="M56 63a20 20 0 1 1-40 0 20 20 0 1 1 40 0Zm-5 9a6 6 0 1 0-12 0 6 6 0 1 0 12 0Z"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
