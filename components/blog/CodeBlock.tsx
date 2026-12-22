"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  html: string;
  code: string;
  language: string;
}

export function CodeBlock({ html, code, language }: CodeBlockProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyError(false);
      setIsCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
      setCopyError(true);
    }
  };

  return (
    <div className="group border-border bg-surface dark:bg-surface-alt relative my-8 overflow-hidden rounded-lg border">
      <div className="bg-surface border-border text-muted flex items-center justify-between border-b px-4 py-1 text-xs">
        <span>{language}</span>
        <button
          type="button"
          aria-label={isCopied ? "코드 복사 완료" : "코드 복사"}
          onClick={copyToClipboard}
          className="hover:text-foreground flex min-h-11 items-center gap-2 rounded px-2 transition-colors"
        >
          {isCopied ? (
            <>
              <Check size={14} aria-hidden="true" />
              <span>복사됨</span>
            </>
          ) : (
            <>
              <Copy size={14} aria-hidden="true" />
              <span>복사</span>
            </>
          )}
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={copyError ? "text-muted px-4 pt-3 text-xs" : "sr-only"}
      >
        {copyError
          ? "복사하지 못했습니다. 코드를 선택해 직접 복사해주세요."
          : isCopied
            ? "코드를 클립보드에 복사했습니다."
            : ""}
      </p>
      <div
        className="shiki-container overflow-x-auto p-6 text-[13px] leading-relaxed sm:text-[14px]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
