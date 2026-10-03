import Link from "next/link";
import { resume } from "@/lib/data";
import { DotLogo } from "@/components/ui/DotLogo";

export function Footer() {
  return (
    <footer className="border-border border-t py-8">
      <div className="page-width text-muted flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="loopy 홈"
            className="group text-foreground flex min-h-11 items-center gap-2.5 font-semibold tracking-tight"
          >
            <DotLogo className="text-foreground group-hover:text-accent size-7 transition-colors" />
            <span>loopy</span>
          </Link>
          <p>
            © {new Date().getFullYear()} {resume.basics.name}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6">
          <a className="text-link" href={`mailto:${resume.basics.email}`}>
            Email
          </a>
          <a
            className="text-link"
            href={resume.basics.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a className="text-link" href="/feed.xml">
            RSS
          </a>
          <Link className="text-link" href="/about">
            소개
          </Link>
        </div>
      </div>
    </footer>
  );
}
