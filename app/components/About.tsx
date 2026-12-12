import { Check } from "lucide-react";
import { about, certifications, experience, projects } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

// Derived from the data so the numbers always match what the page shows.
const facts = [
  { value: experience.reduce((total, employer) => total + employer.roles.length, 0), label: "Professional roles" },
  { value: projects.length, label: "Projects on this site" },
  { value: certifications.length, label: "Certifications" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading id="about" eyebrow="About" title="Engineer across the stack, with a focus on AI." />

        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16 [&>*]:min-w-0">
          <Reveal className="space-y-5 text-base leading-8 text-fg-2 sm:text-[17px]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={100} className="space-y-6">
            <div className="card p-6">
              <h3 className="font-mono text-xs font-medium tracking-wide text-muted uppercase">What I work on</h3>
              <ul className="mt-4 space-y-3">
                {about.focus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-fg">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-surface shadow-card">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse px-3 py-5 text-center sm:px-5">
                  <dt className="mt-1 text-xs leading-snug text-muted">{fact.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
