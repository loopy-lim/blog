"use client";

import { useEffect, useRef } from "react";

export function ScrollIndicator() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const thumb = ref.current;
    if (!thumb) return;
    const root = document.documentElement;
    let frame = 0;
    let timeout = 0;

    function hide() {
      thumb?.removeAttribute("data-visible");
    }

    const update = () => {
      frame = 0;
      const viewport = root.clientHeight;
      const height = root.scrollHeight;
      const range = height - viewport;
      if (range <= 0) return hide();

      const track = viewport - 8;
      const size = Math.min(track, Math.max(32, (viewport / height) * track));
      const progress = Math.max(0, Math.min(1, window.scrollY / range));
      thumb.style.height = `${size}px`;
      thumb.style.transform = `translateY(${(track - size) * progress}px)`;
      thumb.dataset.visible = "true";
      window.clearTimeout(timeout);
      timeout = window.setTimeout(hide, 650);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", hide);
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, []);

  return <div ref={ref} className="scroll-indicator" aria-hidden="true" />;
}
