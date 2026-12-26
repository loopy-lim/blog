"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { Button, Input, Kbd } from "@unikit-bridge/ui/core";
import type { BridgeTextInputRef } from "@unikit-bridge/ui/primitives";
import { PostCard, type PostSummary } from "./PostCard";
import { searchPosts } from "@/lib/blog-search";

export function BlogArchive({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [order, setOrder] = useState<"newest" | "oldest">("newest");
  const inputRef = useRef<BridgeTextInputRef>(null);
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
          제목, 요약, 태그 검색
        </label>
        <Search
          size={18}
          aria-hidden="true"
          className="text-muted pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
        />
        <Input
          ref={inputRef}
          nativeID="post-search"
          type="search"
          value={query}
          onChangeText={setQuery}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              setQuery("");
            }
          }}
          placeholder="제목, 요약, 태그로 검색"
          aria-controls="archive-results"
          autoComplete="off"
          className="bg-surface dark:bg-surface web:transition-colors h-12 rounded-lg pr-14 pl-12 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query ? (
          <Button
            variant="ghost"
            size="icon"
            accessibilityLabel="검색어 지우기"
            onPress={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="text-muted web:transition-colors absolute top-0.5 right-0.5 size-11"
          >
            <X size={16} aria-hidden="true" />
          </Button>
        ) : (
          <Kbd
            aria-hidden={true}
            className="bg-surface-alt absolute top-1/2 right-4 -translate-y-1/2 border"
          >
            /
          </Kbd>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 border-b pb-3">
        <select
          aria-label="태그로 필터"
          value={tag}
          onChange={(event) => setTag(event.target.value)}
          aria-controls="archive-results"
          className="min-h-11 bg-transparent text-sm"
        >
          <option value="">모든 태그</option>
          {tags.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="text-muted mr-auto text-xs"
        >
          {results.length}개의 글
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
              <Button
                variant="link"
                onPress={resetFilters}
                className="web:transition-colors mx-auto mt-4 min-h-11 underline"
              >
                필터 초기화
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
