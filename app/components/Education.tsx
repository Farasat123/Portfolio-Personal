import { ArrowRight, Award, Brain, CalendarRange, CodeXml, GraduationCap, Layers, School, Smartphone } from "lucide-react";
import { certifications, education, type CourseGroup, type EducationEntry } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const groupIcons: Record<CourseGroup["title"], typeof Brain> = {
  "Programming Foundations": CodeXml,
  "Software Engineering": Layers,
  "AI & Data": Brain,
  "Application Development": Smartphone,
};

function Period({ item }: { item: EducationEntry }) {
  return (
    <p className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-fg-2">
      <CalendarRange className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
      <time dateTime={String(item.startYear)}>{item.startYear}</time>
      <span aria-hidden="true">–</span>
      <span className="sr-only">to</span>
      <time dateTime={String(item.endYear)}>{item.endYear}</time>
    </p>
  );
}

export default function Education() {
  const [degree, ...earlier] = education;
  const years = Array.from({ length: degree.endYear - degree.startYear + 1 }, (_, i) => degree.startYear + i);
  const courseCount = degree.courseGroups.reduce((total, group) => total + group.courses.length, 0);

  // Derived from the data above, so they stay accurate when it changes.
  const facts = [
    { value: `${degree.endYear - degree.startYear} yrs`, label: "Degree program" },
    { value: courseCount, label: "Core courses" },
    { value: degree.courseGroups.length, label: "Focus areas" },
  ];

  return (
    <section id="education" aria-labelledby="education-title" className="section border-t border-line bg-bg-subtle/60">
      <div className="container-page">
        <SectionHeading
          id="education"
          eyebrow="Education"
          title="Academic background"
          description="A software engineering degree covering the full development lifecycle, from programming foundations to architecture, testing and AI."
        />

        <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr] [&>*]:min-w-0">
          {/* Featured degree */}
          <Reveal as="article" className="card overflow-hidden">
            <header className="relative border-b border-line bg-gradient-to-br from-accent-soft via-surface to-surface p-6 sm:p-8">
              <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-60 [mask-image:linear-gradient(to_left,#000,transparent_70%)]" />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-accent-fg shadow-card">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="eyebrow">{degree.level}</p>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-fg sm:text-2xl">{degree.degree}</h3>
                    <p className="mt-1 text-sm font-medium text-fg-2">{degree.institution}</p>
                  </div>
                </div>
                <Period item={degree} />
              </div>

              {/* Year track */}
              <ol aria-hidden="true" className="relative mt-7 flex items-center justify-between">
                <span className="absolute inset-x-1 top-1/2 h-px -translate-y-1/2 bg-accent/40" />
                {years.map((year) => (
                  <li key={year} className="relative flex flex-col items-center">
                    <span className="h-2.5 w-2.5 rounded-full border-2 border-surface bg-accent ring-1 ring-accent/40" />
                    <span className="absolute top-4 font-mono text-[10px] text-muted">{year}</span>
                  </li>
                ))}
              </ol>
            </header>

            <div className="p-6 pt-9 sm:p-8 sm:pt-10">
              {degree.note && <p className="text-sm leading-7 text-muted">{degree.note}</p>}

              <div className="mt-6 flex items-baseline justify-between">
                <h4 className="font-mono text-xs font-medium tracking-wide text-muted uppercase">Relevant coursework</h4>
                <span className="font-mono text-xs text-muted">{courseCount} courses</span>
              </div>

              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {degree.courseGroups.map((group) => {
                  const Icon = groupIcons[group.title];
                  return (
                    <li
                      key={group.title}
                      className="rounded-lg border border-line bg-surface-2 p-4 transition-colors duration-200 hover:border-line-strong"
                    >
                      <p className="flex items-center gap-2.5 text-sm font-semibold text-fg">
                        <span className="grid h-7 w-7 place-items-center rounded-md bg-accent-soft text-accent">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        {group.title}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {group.courses.map((course) => (
                          <li key={course} className="flex items-start gap-2 text-[13px] leading-5 text-fg-2">
                            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                            {course}
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Earlier education + facts */}
          <div className="grid gap-6">
            {earlier.map((item, index) => (
              <Reveal as="article" key={item.degree} delay={100 + index * 80} className="card-interactive p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line-strong bg-surface-2 text-fg">
                    <School className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <Period item={item} />
                </div>
                <p className="eyebrow mt-5">{item.level}</p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-fg">{item.degree}</h3>
                <p className="mt-1 text-sm font-medium text-fg-2">{item.institution}</p>
                {item.note && <p className="mt-3 text-sm leading-7 text-muted">{item.note}</p>}
              </Reveal>
            ))}

            <Reveal delay={150}>
              <a
                href="#certifications"
                className="card-interactive group flex items-start gap-4 p-6"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="eyebrow block">Continued learning</span>
                  <span className="mt-1.5 block text-base font-semibold text-fg">
                    {certifications.length} completed certifications
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-muted">
                    Courses in AI, data science, software architecture and project management.
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent">
                    View certifications
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={200}>
              <dl className="grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-surface shadow-card">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col-reverse px-3 py-5 text-center">
                    <dt className="mt-1 text-xs leading-snug text-muted">{fact.label}</dt>
                    <dd className="text-2xl font-semibold tracking-tight text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
