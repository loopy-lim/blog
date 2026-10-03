"use client";

import { useEffect } from "react";

type ErrorWithDigest = Error & { digest?: string };

export default function Error({
  error,
  reset,
}: {
  error: ErrorWithDigest;
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App Router error boundary caught an error:", error);
    if (error?.digest) {
      console.error("Error digest:", error.digest);
    }
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-panel border-border relative w-full max-w-lg overflow-hidden rounded-xl border p-12">
        <h1 className="text-foreground text-3xl font-bold tracking-tight">
          페이지를 불러오지 못했습니다.
        </h1>
        <p className="text-muted mt-4 text-base leading-relaxed font-medium">
          잠시 후 다시 시도해주세요. 문제가 계속되면 홈에서 다른 글을 확인할 수
          있습니다.
        </p>

        <div className="bg-surface-alt border-border text-muted mt-10 rounded-lg border p-6 font-mono text-[13px] leading-relaxed break-all">
          <span className="text-muted mr-2">DIGEST:</span>
          {error?.digest ?? "N/A"}
        </div>

        <button
          type="button"
          onClick={reset}
          className="bg-foreground text-background mt-10 inline-flex w-full items-center justify-center rounded-lg px-8 py-3.5 text-sm font-bold transition-colors duration-300 hover:opacity-85 active:scale-[0.98] sm:w-auto"
        >
          다시 시도
        </button>
      </div>
    </div>
  );
}
