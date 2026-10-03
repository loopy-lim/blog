"use client";

import { useEffect, useState } from "react";
import { DotCluster } from "@/components/ui/DotCluster";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents({
  collapsible = false,
}: {
  collapsible?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const findHeadings = () => {
      const article = document.querySelector(".article-content");
      if (!article) return false;

      const elements = article.querySelectorAll("h1[id], h2[id], h3[id]");
      if (elements.length === 0) return false;

      const items: TOCItem[] = Array.from(elements).map((el) => ({
        id: el.id,
        text: el.textContent || "",
        level: parseInt(el.tagName[1]),
      }));
      setHeadings(items);
      return true;
    };

    if (findHeadings()) return;

    const observer = new MutationObserver(() => {
      if (findHeadings()) {
        observer.disconnect();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [mounted]);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-100px 0px -70% 0px",
        threshold: 0,
      },
    );

    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (!mounted || headings.length === 0) return null;

  const links = (
    <nav aria-label="글 목차" className="relative">
      <ul className="relative z-10">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;

          return (
            <li key={heading.id} className="group/toc relative">
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  setActiveId(heading.id);
                  if (collapsible)
                    document
                      .getElementById(heading.id)
                      ?.focus({ preventScroll: true });
                }}
                className={`toc-link hover:text-foreground relative block min-h-11 border-l py-3 pr-3 text-xs leading-relaxed transition-colors ${
                  heading.level > 2 ? "pl-6" : "pl-4"
                } ${
                  isActive
                    ? "text-foreground border-border bg-surface-alt"
                    : "text-muted border-border"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return collapsible ? (
    <details className="border-border bg-surface rounded-lg border">
      <summary className="min-h-11 px-4 py-3 text-sm font-bold">
        이 글의 목차
      </summary>
      <div className="px-4 pb-4">{links}</div>
    </details>
  ) : (
    <div>
      <h2 className="eyebrow mb-4 flex items-center gap-3">
        <DotCluster />이 글의 목차
      </h2>
      {links}
    </div>
  );
}
