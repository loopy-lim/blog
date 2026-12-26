import { ChevronDown, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface ArticleDisclosureProps {
  icon: LucideIcon;
  title: string;
  meta?: ReactNode;
  children: ReactNode;
}

export function ArticleDisclosure({
  icon: Icon,
  title,
  meta,
  children,
}: ArticleDisclosureProps) {
  return (
    <details className="group/disclosure bg-surface rounded-xl border">
      <summary className="flex min-h-12 list-none items-center gap-2.5 rounded-xl px-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        <Icon size={18} className="text-accent" aria-hidden="true" />
        <span className="grow">{title}</span>
        {meta}
        <ChevronDown
          size={18}
          aria-hidden="true"
          className="text-muted group-open/disclosure:rotate-180 motion-safe:transition-transform"
        />
      </summary>
      <div className="mx-4 border-t pt-2 pb-3">{children}</div>
    </details>
  );
}
