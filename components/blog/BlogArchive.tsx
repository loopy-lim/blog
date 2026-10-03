"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { PostCard, type PostSummary } from "./PostCard";
import { searchPosts } from "@/lib/blog-search";

export function BlogArchive({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [order, setOrder] = useState<"newest" | "oldest">("newest");
  const inputRef = useRef<HTMLInputElement>(null);
  const tags = [...new Set(posts.flatMap((post) => post.tags ?? []))].sort();
  const results = searchPosts(posts, query, tag, order);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("input, textarea, select"))
      )
        return;
      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const resetFilters = () => {
    setQuery("");
    setTag("");
    inputRef.current?.focus();
  };

  return (
    <div>
      <div role="search" aria-label="글 검색" className="relative mb-5">
        <label htmlFor="post-search" className="sr-only">
          제목, 내용, 태그 검색
        </label>
        <Search
          size={18}
          aria-hidden="true"
          className="text-muted pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
        />
        <input
          ref={inputRef}
          id="post-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              setQuery("");
            }
          }}
          placeholder="제목, 내용, 태그로 검색"
          aria-controls="archive-results"
          autoComplete="off"
          className="border-border bg-surface text-foreground placeholder:text-muted focus:border-foreground h-12 w-full rounded-lg border pr-14 pl-12 text-sm [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query ? (
          <button
            type="button"
            aria-label="검색어 지우기"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="text-muted hover:text-foreground absolute top-0.5 right-0.5 flex size-11 items-center justify-center rounded-lg"
          >
            <X size={16} aria-hidden="true" />
          </button>
        ) : (
          <kbd
            aria-hidden="true"
            className="border-border text-muted pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 rounded border px-1.5 text-xs"
          >
            /
          </kbd>
        )}
      </div>

      <div
        className="mb-5 flex flex-wrap gap-2"
        role="group"
        aria-label="태그로 필터"
      >
        {["", ...tags].map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={tag === value}
            onClick={() => setTag(value)}
            aria-controls="archive-results"
            className={`min-h-11 rounded-lg px-3 text-sm transition-colors ${tag === value ? "bg-foreground text-background" : "text-muted hover:bg-surface-alt hover:text-foreground"}`}
          >
            {value || "전체"}
          </button>
        ))}
      </div>

      <div className="border-border flex items-center justify-between gap-4 border-b pb-4">
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="text-muted text-xs"
        >
          {results.length}개의 글{tag ? ` · ${tag}` : ""}
        </p>
        <label className="text-muted flex min-h-11 items-center gap-2 text-xs">
          <span className="sr-only">글 정렬</span>
          <select
            aria-label="글 정렬"
            value={order}
            onChange={(event) =>
              setOrder(event.target.value === "oldest" ? "oldest" : "newest")
            }
            className="text-foreground min-h-11 bg-transparent text-sm"
          >
            <option value="newest">최신순</option>
            <option value="oldest">오래된순</option>
          </select>
        </label>
      </div>
      <div id="archive-results">
        {results.length ? (
          results.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg font-bold">
              {posts.length
                ? "검색 결과가 없습니다"
                : "아직 작성된 글이 없습니다"}
            </p>
            <p className="text-muted mt-2 text-sm">
              {posts.length
                ? "다른 검색어를 입력하거나 태그를 바꿔보세요."
                : "새로운 기록으로 곧 찾아뵙겠습니다."}
            </p>
            {posts.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-link mt-4 underline underline-offset-4"
              >
                필터 초기화
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
