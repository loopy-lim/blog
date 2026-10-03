"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const progressDots = Array.from({ length: 12 }, (_, index) => {
  const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
  return { x: 12 + Math.cos(angle) * 9, y: 12 + Math.sin(angle) * 9 };
});

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  const [showReturn, setShowReturn] = useState(false);
  useEffect(() => {
    const article = document.querySelector(".article-content");
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!article) return;
        const bounds = article.getBoundingClientRect();
        const start = bounds.top + window.scrollY - 100;
        const end = bounds.bottom + window.scrollY - window.innerHeight;
        const total = end - start;
        const percent =
          total > 0
            ? ((window.scrollY - start) / total) * 100
            : bounds.bottom <= window.innerHeight
              ? 100
              : 0;
        setProgress(Math.min(100, Math.max(0, percent)));
        setShowReturn(window.scrollY > 500);
      });
    };
    const resize = new ResizeObserver(update);
    if (article) resize.observe(article);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <>
      <div
        className="reading-progress"
        style={{ width: "100%", transform: `scaleX(${progress / 100})` }}
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="읽기 진행률"
      />
      {showReturn && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            })
          }
          aria-label={`읽기 진행률 ${Math.round(progress)}%. 글 처음으로 이동`}
          className="reading-return text-foreground fixed right-5 bottom-5 z-30 inline-flex min-h-11 items-center gap-3 rounded-full border px-3 text-xs tabular-nums"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-6 shrink-0"
            aria-hidden="true"
            focusable="false"
          >
            {progressDots.map((dot, index) => (
              <circle
                key={index}
                cx={dot.x}
                cy={dot.y}
                r="1.25"
                fill={
                  index < Math.round((progress / 100) * progressDots.length)
                    ? "var(--accent)"
                    : "var(--border)"
                }
              />
            ))}
          </svg>
          {Math.round(progress)}% <ArrowUp size={16} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
