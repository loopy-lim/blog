import { resume } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import { DotCluster } from "./ui/DotCluster";

export function Contact() {
  return (
    <section id="contact" className="border-border border-t py-12 sm:py-16">
      <div className="page-width flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-3 text-lg font-bold">
            <DotCluster />
            이야기를 나누고 싶다면
          </h2>
          <p className="text-muted mt-2 text-sm">
            궁금한 점이나 함께 풀고 싶은 문제가 있다면 편하게 연락주세요.
          </p>
        </div>
        <a
          className="text-link shrink-0"
          href={`mailto:${resume.basics.email}`}
        >
          {resume.basics.email} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
