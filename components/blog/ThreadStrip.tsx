"use client";

import Link from "next/link";
import { ItemSequence } from "@unikit-bridge/ui/core";
import type { Series, SeriesNavigation } from "@/lib/series";

export function ThreadStrip({ series }: { series: Series | SeriesNavigation }) {
  return (
    <nav aria-label={`${series.title} 연재 순서`}>
      <ol className="before:bg-border relative before:absolute before:inset-y-6 before:left-[13.5px] before:w-px">
        {series.parts.map(({ post, minutes }, index) => {
          const current = "position" in series && series.position === index + 1;
          return (
            <li key={post.id}>
              <Link
                href={`/blog/${post.slug}/`}
                aria-current={current ? "page" : undefined}
                className="decoration-accent relative block underline-offset-4 hover:underline"
              >
                <ItemSequence
                  position={index + 1}
                  title={post.title}
                  current={current}
                  meta={
                    <span className="text-muted flex gap-3 text-xs tabular-nums">
                      <time dateTime={post.publishedAt}>
                        {post.publishedAt.replaceAll("-", ".")}
                      </time>
                      <span className="w-7 text-right">{minutes}분</span>
                    </span>
                  }
                />
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
