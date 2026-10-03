"use client";

import { useEffect, useRef, useState } from "react";
import { ImageOff, Maximize2, X } from "lucide-react";

interface ZoomableImageProps {
  src: string;
  alt: string;
  caption?: string;
}

function imageTransform(from: DOMRect, to: DOMRect) {
  if (!to.width || !to.height) return "none";
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}

const zoomTiming = { easing: "cubic-bezier(0.22, 1, 0.36, 1)" };

export function ZoomableImage({ src, alt, caption }: ZoomableImageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sourceRef = useRef<HTMLImageElement>(null);
  const expandedRef = useRef<HTMLImageElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const closingRef = useRef(false);

  const closeImage = () => {
    const dialog = dialogRef.current;
    const image = expandedRef.current;
    const source = sourceRef.current;
    if (!dialog?.open || closingRef.current) return;
    closingRef.current = true;
    dialog.dataset.closing = "true";
    if (
      !image ||
      !source ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsOpen(false);
      return;
    }
    // Preserve the current position even when closing before opening finishes.
    const current = image.getBoundingClientRect();
    animationRef.current?.cancel();
    const expanded = image.getBoundingClientRect();
    const animation = image.animate(
      [
        { transform: imageTransform(current, expanded), borderRadius: "8px" },
        {
          transform: imageTransform(source.getBoundingClientRect(), expanded),
          borderRadius: "8px",
        },
      ],
      { ...zoomTiming, duration: 280, fill: "forwards" },
    );
    animationRef.current = animation;
    animation.onfinish = () => setIsOpen(false);
  };
  const handleImageError = () => {
    setIsOpen(false);
    setFailed(true);
  };

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const scrollPosition = { left: window.scrollX, top: window.scrollY };
    const trigger = triggerRef.current;
    const source = sourceRef.current;
    const origin = source?.getBoundingClientRect();
    closingRef.current = false;
    delete dialog.dataset.closing;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    if (trigger) trigger.dataset.zoomed = "true";

    const image = expandedRef.current;
    if (
      image &&
      origin &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      animationRef.current = image.animate(
        [
          {
            transform: imageTransform(origin, image.getBoundingClientRect()),
            borderRadius: "8px",
          },
          { transform: "none", borderRadius: "8px" },
        ],
        { ...zoomTiming, duration: 420 },
      );
    }
    return () => {
      animationRef.current?.cancel();
      animationRef.current = null;
      closingRef.current = false;
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger) {
        delete trigger.dataset.zoomed;
        if (trigger.isConnected) {
          trigger.focus({ preventScroll: true });
          if (
            window.scrollX !== scrollPosition.left ||
            window.scrollY !== scrollPosition.top
          )
            window.scrollTo({ ...scrollPosition, behavior: "instant" });
        }
      }
    };
  }, [isOpen]);

  if (failed)
    return (
      <div className="border-border bg-surface-alt text-muted flex min-h-32 items-center justify-center gap-3 rounded-lg border p-6 text-sm">
        <ImageOff size={18} aria-hidden="true" />
        이미지를 불러오지 못했습니다.
      </div>
    );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${alt} 확대 보기`}
        aria-haspopup="dialog"
        className="image-zoom-trigger border-border bg-surface-alt group/zoom relative block w-full cursor-zoom-in overflow-hidden rounded-lg border"
        onClick={() => setIsOpen(true)}
      >
        <img
          ref={sourceRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={handleImageError}
          className="mx-auto block max-h-[75vh] max-w-full object-contain"
        />
        <span className="image-zoom-hint" aria-hidden="true">
          <Maximize2 size={16} />
        </span>
      </button>
      <dialog
        ref={dialogRef}
        aria-label={`${caption || alt} 확대 보기`}
        onClose={(event) => {
          if (!event.currentTarget.open) setIsOpen(false);
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeImage();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeImage();
        }}
        className="image-zoom-dialog text-foreground"
      >
        <button
          ref={closeRef}
          type="button"
          aria-label="확대 이미지 닫기"
          onClick={closeImage}
          className="image-zoom-close"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <figure className="image-zoom-figure">
          <button
            type="button"
            aria-label="이미지를 닫고 본문으로 돌아가기"
            onClick={closeImage}
            className="image-zoom-media"
          >
            <img
              ref={expandedRef}
              src={src}
              alt={alt}
              onError={handleImageError}
              draggable={false}
            />
          </button>
          {caption && (
            <figcaption className="image-zoom-caption">{caption}</figcaption>
          )}
        </figure>
      </dialog>
    </>
  );
}
