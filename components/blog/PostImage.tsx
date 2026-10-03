"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";

export function PostImage({
  src,
  eager = false,
}: {
  src: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className="bg-surface-alt text-muted flex h-full min-h-24 items-center justify-center gap-2 p-4 text-xs">
      <ImageOff size={16} aria-hidden="true" />
      이미지를 불러오지 못했습니다
    </div>
  ) : (
    <img
      src={src}
      alt=""
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}
