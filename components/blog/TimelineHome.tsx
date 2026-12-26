"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, ToggleGroup, ToggleGroupItem } from "@unikit-bridge/ui/core";
import { Layers, Search } from "lucide-react";
import { Change } from "@/components/blog/Change";
import { ThreadStrip } from "@/components/blog/ThreadStrip";
import { buildStations } from "@/lib/timeline";
import type { Article } from "@/lib/static-data";

export function TimelineHome({ articles }: { articles: Article[] }) {
  const [selected, setSelected] = useState("전체");
  const categories = new Set(["전체"]);
  for (const { post } of articles) {
    if (post.category) categories.add(post.category);
  }
  const category = categories.has(selected) ? selected : "전체";

  useEffect(() => {
    setSelected(new URLSearchParams(location.search).get("category") || "전체");
  }, []);

  function chooseCategory(value: string) {
    const url = new URL(location.href);
    if (value && value !== "전체") url.searchParams.set("category", value);
    else url.searchParams.delete("category");
    window.history.replaceState(null, "", url);
    setSelected(value || "전체");
  }

  const filtered =
    category === "전체"
      ? articles
      : articles.filter(({ post }) => post.category === category);
  const stations = buildStations(filtered);

  return (
    <section aria-label="개발 기록">
      <div className="flex flex-wrap items-center justify-between border-b">
        <ToggleGroup
          type="single"
          variant="line"
          accessibilityRole="group"
          accessibilityLabel="글 종류"
          value={category}
          onValueChange={chooseCategory}
          className="gap-1 sm:gap-4"
        >
          {[...categories].map((name) => (
            <ToggleGroupItem
              key={name}
              value={name}
              aria-controls="records"
              className="h-12"
            >
              {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Button
          asChild
          variant="link"
          className="text-muted web:transition-colors min-h-11 min-w-11 px-2"
        >
          <Link href="/blog/" aria-label="글 검색">
            <Search size={17} aria-hidden="true" />
            <span className="hidden sm:inline">글 검색</span>
          </Link>
        </Button>
      </div>
      <p role="status" className="sr-only">
        {category} {filtered.length}편
      </p>
      <div id="records" className="sm:grid sm:grid-cols-[6.5rem_minmax(0,1fr)]">
        {stations.map((station) => {
          switch (station.type) {
            case "year":
              return (
                <h2
                  key={station.year}
                  className="text-muted pt-7 font-mono text-sm sm:col-start-1 sm:pt-9"
                >
                  {station.year}
                </h2>
              );
            case "thread": {
              const { series } = station;
              const first = series.parts[0].post;
              return (
                <section
                  key={series.title}
                  className="border-b pt-3 pb-6 sm:col-start-2 sm:pt-8"
                >
                  <p className="text-accent flex items-start gap-2 text-sm font-medium">
                    <Layers
                      size={16}
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {first.category && `${first.category} · `}
                      {series.title} · {series.parts.length}편
                    </span>
                  </p>
                  {first.question && (
                    <h3 className="mt-2 mb-4 text-[1.5rem] leading-snug font-bold tracking-[-.035em] text-balance sm:text-[1.875rem]">
                      {first.question}
                    </h3>
                  )}
                  <ThreadStrip series={series} />
                </section>
              );
            }
            case "tiles":
              return (
                <div
                  key={station.articles[0].post.id}
                  className={`grid border-b sm:col-start-2 ${station.articles.length > 1 ? "md:grid-cols-2 md:gap-10" : ""}`}
                >
                  {station.articles.map((article) => (
                    <RecordLink key={article.post.id} article={article} />
                  ))}
                </div>
              );
            case "post":
              return (
                <div
                  key={station.article.post.id}
                  className="border-b sm:col-start-2"
                >
                  <RecordLink article={station.article} />
                </div>
              );
          }
        })}
      </div>
    </section>
  );
}

function RecordLink({ article: { post, minutes } }: { article: Article }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group flex flex-col py-6 sm:py-8"
    >
      <p className="text-muted flex flex-wrap gap-x-3 text-xs tabular-nums">
        <span>{post.category}</span>
        <time dateTime={post.publishedAt}>
          {post.publishedAt.replaceAll("-", ".")}
        </time>
        <span>{minutes}분</span>
      </p>
      <h3 className="group-hover:text-accent mt-2 text-xl leading-snug font-bold tracking-[-.025em] transition-colors">
        {post.question ?? post.title}
      </h3>
      <p className="text-muted mt-2 text-[0.9375rem] leading-relaxed">
        {post.question ? post.title : post.description}
      </p>
      {post.result && (
        <div className="mt-auto pt-5">
          <Change {...post.result} />
        </div>
      )}
    </Link>
  );
}
