"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { KeyboardEvent } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import {
  getThemePreference,
  setThemePreference,
  subscribeToTheme,
} from "@/lib/theme";
import type { ThemePreference } from "@/lib/theme";

const themes = [
  { value: "system", label: "시스템", Icon: Monitor },
  { value: "light", label: "라이트", Icon: Sun },
  { value: "dark", label: "다크", Icon: Moon },
] as const;

export function ThemeSelect() {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribeToTheme,
    getThemePreference,
    () => "system",
  );
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current =
    themes.find((theme) => theme.value === preference) ?? themes[0];
  const Icon = current.Icon;

  useEffect(() => {
    if (!open) return;
    itemRefs.current[
      themes.findIndex((theme) => theme.value === preference)
    ]?.focus({ preventScroll: true });
    const closeOutside = (event: Event) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open, preference]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const navigateMenu = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    const index = itemRefs.current.findIndex(
      (item) => item === document.activeElement,
    );
    const next =
      event.key === "ArrowDown"
        ? (index + 1) % themes.length
        : event.key === "ArrowUp"
          ? (index + themes.length - 1) % themes.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? themes.length - 1
              : null;
    if (next !== null) {
      event.preventDefault();
      itemRefs.current[next]?.focus({ preventScroll: true });
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`색상 테마 선택, 현재 ${current.label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        title={`테마: ${current.label}`}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={`nav-control ${open ? "bg-surface-alt text-foreground" : "text-muted"}`}
      >
        <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
      </button>
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="색상 테마"
          onKeyDown={navigateMenu}
          className="border-border bg-surface absolute top-full right-0 z-10 mt-3 w-44 rounded-2xl border p-1.5 shadow-[0_8px_32px_#00000014]"
        >
          {themes.map(({ value, label, Icon: ThemeIcon }, index) => (
            <button
              key={value}
              ref={(element) => {
                itemRefs.current[index] = element;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={preference === value}
              tabIndex={preference === value ? 0 : -1}
              onClick={() => {
                setThemePreference(value);
                close();
              }}
              className={`hover:bg-surface-alt focus-visible:bg-surface-alt flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm focus-visible:-outline-offset-2 ${preference === value ? "text-foreground" : "text-muted"}`}
            >
              <ThemeIcon size={16} strokeWidth={1.5} aria-hidden="true" />
              <span className="flex-1 text-left">{label}</span>
              {preference === value && (
                <Check size={14} className="text-accent" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
