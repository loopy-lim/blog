import { resume } from "@/lib/data";
import { DotCluster } from "./ui/DotCluster";

export function Background() {
  return (
    <section className="page-width py-16 sm:py-20">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold tracking-tight">
        <DotCluster />
        배경
      </h2>
      <dl className="grid gap-8 text-sm sm:grid-cols-3">
        <div>
          <dt className="eyebrow mb-3">학력</dt>
          {resume.education.map((education) => (
            <dd key={education.school}>
              <p className="font-bold">{education.school}</p>
              <p className="text-muted mt-1">{education.degree}</p>
              <p className="text-muted mt-2 text-xs">{education.period}</p>
            </dd>
          ))}
        </div>
        <div>
          <dt className="eyebrow mb-3">병역</dt>
          <dd>
            <p className="font-bold">{resume.military.service}</p>
            <p className="text-muted mt-1">{resume.military.role}</p>
          </dd>
        </div>
        <div>
          <dt className="eyebrow mb-3">어학</dt>
          {resume.certifications.map((certification) => (
            <dd className="font-bold" key={certification.name}>
              {certification.name}
            </dd>
          ))}
        </div>
      </dl>
    </section>
  );
}
