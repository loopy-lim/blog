"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link as LinkIcon } from "lucide-react";

export function ReadingTools({ minutes }: { minutes: number }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );
  const copyLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.hash = "";
      await navigator.clipboard.writeText(url.toString());
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setStatus("idle"), 3000);
  };
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
      <p className="text-muted text-sm">
        {minutes > 0 && `약 ${minutes}분 읽기`}
      </p>
      <button
        type="button"
        onClick={copyLink}
        className="text-muted hover:bg-surface-alt hover:text-foreground inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-xs transition-colors"
      >
        {status === "copied" ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <LinkIcon size={14} aria-hidden="true" />
        )}
        {status === "copied" ? "복사됨" : "링크 복사"}
      </button>
      <p
        role="status"
        className={
          status === "failed" ? "text-muted w-full text-xs" : "sr-only"
        }
      >
        {status === "copied"
          ? "글 링크를 복사했습니다."
          : status === "failed"
            ? "링크를 복사하지 못했습니다. 주소창에서 직접 복사해주세요."
            : ""}
      </p>
    </div>
  );
}
