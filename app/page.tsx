import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { publishedArticles } from "@/lib/static-data";
import { TimelineHome } from "@/components/blog/TimelineHome";
import { StackDrawing } from "@/components/ui/StackDrawing";
import { siteConfig } from "@/site.config";

export const metadata = {
  title: siteConfig.headline,
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
};

export default function Home() {
  return (
    <div className="page-width max-w-[56rem] pb-24">
      <header className="grid grid-cols-[1fr_27%] items-center pt-8 pb-7 sm:grid-cols-[1fr_36%] sm:gap-x-6 sm:py-12">
        <div className="sm:self-end">
          <p className="text-muted text-sm font-medium sm:text-base">
            {siteConfig.author}{" "}
            <span className="mx-1" aria-hidden="true">
              /
            </span>{" "}
            loopy
          </p>
          <h1 className="mt-2 text-[clamp(1.5rem,6.6vw,3.125rem)] leading-tight font-bold tracking-[-.055em]">
            {siteConfig.headline}
          </h1>
        </div>
        <StackDrawing />
        <div className="col-span-2 mt-4 sm:col-span-1 sm:self-start">
          <p className="text-muted max-w-[29rem] text-base leading-[1.8] tracking-[-.012em] text-pretty sm:text-lg">
            프론트엔드 개발을 하다 보니 화면 뒤에서 일어나는 일이
            궁금해졌습니다. 작은 프로그램을 직접 만들며 런타임과 시스템을
            공부합니다.
          </p>
          <div className="mt-3 flex gap-5">
            <Link href="/about/" className="text-link text-foreground gap-1.5">
              소개 <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href={siteConfig.links.github} className="text-link gap-1">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>
      <TimelineHome articles={publishedArticles()} />
    </div>
  );
}
