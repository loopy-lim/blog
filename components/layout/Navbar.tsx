"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { resume } from "@/lib/data";
import { ThemeSelect } from "@/components/ui/ThemeSelect";
import { DotLogo } from "@/components/ui/DotLogo";

const navItems = [
  { name: "홈", href: "/" },
  { name: "글", href: "/blog" },
  { name: "소개", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onResize);
    return () => {
      desktop.removeEventListener("change", onResize);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : href === "/about"
        ? ["/about", "/projects", "/experience"].some((route) =>
            pathname.startsWith(route),
          )
        : pathname.startsWith(href);

  return (
    <header
      data-scrolled={scrolled}
      className="pointer-events-none sticky top-0 z-50 h-22 py-3"
    >
      <div className="nav-glass pointer-events-auto mx-auto flex items-center justify-between gap-2 border md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="group flex min-h-11 w-fit shrink-0 items-center gap-2.5"
          aria-label="loopy 홈"
        >
          <DotLogo className="nav-brand-mark text-foreground group-hover:text-accent transition-colors" />
          <span className="text-[1.25rem] leading-none font-semibold tracking-[-0.05em]">
            loopy
          </span>
        </Link>
        <nav aria-label="주 메뉴" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`nav-link ${isActive(item.href) ? "text-foreground" : "text-muted"}`}
            >
              <span
                aria-hidden="true"
                className={`nav-current-dot ${isActive(item.href) ? "bg-accent" : "bg-transparent"}`}
              />
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-1">
          <ThemeSelect />
          <button
            ref={triggerRef}
            type="button"
            aria-label="메뉴 열기"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className="nav-control md:hidden"
          >
            <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-labelledby="mobile-menu-title"
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false);
        }}
        className="border-border bg-surface text-foreground pointer-events-auto fixed inset-x-0 top-4 m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl border p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="mobile-menu-title"
            className="flex items-center gap-2.5 font-semibold tracking-tight"
          >
            <DotLogo className="size-7" />
            <span>
              loopy <span className="sr-only">메뉴</span>
            </span>
          </h2>
          <button
            type="button"
            aria-label="메뉴 닫기"
            onClick={() => setMenuOpen(false)}
            className="nav-control"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="모바일 주 메뉴" className="flex flex-col">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={`hover:bg-surface-alt flex items-center gap-3 rounded-lg px-3 py-3 text-base ${isActive(item.href) ? "text-foreground" : "text-muted"}`}
            >
              <span
                aria-hidden="true"
                className={`nav-current-dot ${isActive(item.href) ? "bg-accent" : "bg-transparent"}`}
              />
              {item.name}
            </Link>
          ))}
          <a
            href={resume.basics.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border-border text-muted mt-4 flex items-center justify-between border-t px-3 pt-4 text-sm"
          >
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </dialog>
    </header>
  );
}
