import { experience } from "../data/portfolio";
import Reveal from "./Reveal";
import ScrollTimeline from "./ScrollTimeline";
import SectionHeading from "./SectionHeading";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section border-t border-line bg-bg-subtle/60">
      <div className="container-page">
        <SectionHeading
          id="experience"
          eyebrow="Experience"
          title="Professional experience"
          description="Roles across full-stack web development and AI/ML, from internships to an engineering position."
        />

        <ScrollTimeline
          className="mx-auto max-w-4xl space-y-6 sm:space-y-8"
          railClassName="top-4 bottom-4 left-4 sm:top-5 sm:bottom-5 sm:left-5"
        >
          {experience.map((employer, index) => {
            const first = employer.roles[employer.roles.length - 1];
            const last = employer.roles[0];
            const span = employer.roles.length > 1 ? `${first.period.split("–")[0].trim()} – ${last.period.split("–")[1].trim()}` : last.period;

            return (
              <Reveal as="li" key={employer.company} delay={index * 80} className="relative pl-12 sm:pl-20">
                <span
                  aria-hidden="true"
                  data-timeline-marker
                  className="absolute top-0 left-0 z-10 grid h-8 w-8 place-items-center rounded-lg border border-line-strong bg-surface font-mono text-xs font-semibold text-fg shadow-card transition-[background-color,border-color,color,box-shadow,transform] duration-300 sm:h-10 sm:w-10 data-[active=true]:scale-105 data-[active=true]:border-accent data-[active=true]:bg-accent data-[active=true]:text-accent-fg data-[active=true]:shadow-[0_0_0_4px_var(--accent-soft)] motion-reduce:transition-none motion-reduce:data-[active=true]:scale-100"
                >
                  {initials(employer.company)}
                </span>

                <article className="card-interactive p-5 sm:p-7">
                  <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-fg sm:text-xl">{employer.company}</h3>
                    {employer.roles.length > 1 && <p className="font-mono text-xs text-muted">{span}</p>}
                  </header>

                  <ol className={employer.roles.length > 1 ? "mt-5 space-y-6 border-l border-line pl-5" : "mt-3"}>
                    {employer.roles.map((role) => (
                      <li key={role.title} className="relative">
                        {employer.roles.length > 1 && (
                          <span
                            aria-hidden="true"
                            data-timeline-marker
                            className="absolute top-2 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-surface bg-line-strong ring-1 ring-line-strong transition-colors duration-300 data-[active=true]:bg-accent data-[active=true]:ring-accent motion-reduce:transition-none"
                          />
                        )}
                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                          <h4 className="text-base font-semibold text-fg">{role.title}</h4>
                          <p className="font-mono text-xs text-muted">
                            <time dateTime={role.start}>{role.period.split("–")[0].trim()}</time>
                            {" – "}
                            <time dateTime={role.end}>{role.period.split("–")[1].trim()}</time>
                          </p>
                        </div>
                        <p className="mt-1.5">
                          <span className="tag">{role.type}</span>
                        </p>
                        <p className="mt-3 text-sm leading-7 text-muted">{role.summary}</p>
                        {role.tech && role.tech.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
                            {role.tech.map((tech) => (
                              <li key={tech} className="tag">
                                {tech}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ol>
                </article>
              </Reveal>
            );
          })}
        </ScrollTimeline>
      </div>
    </section>
  );
}
