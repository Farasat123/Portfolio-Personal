import { ArrowUpRight, Award } from "lucide-react";
import { certifications } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading
          id="certifications"
          eyebrow="Certifications"
          title="Courses & credentials"
          description="Completed courses in AI, data science, software engineering and project management."
        />

        <Reveal as="ul" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <li key={cert.link}>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="card-interactive group flex h-full items-start gap-4 p-5"
                aria-label={`View certificate: ${cert.title}${cert.issuer ? ` by ${cert.issuer}` : ""} (opens in a new tab)`}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Award className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-snug font-semibold text-fg">{cert.title}</span>
                  {(cert.issuer || cert.date) && (
                    <span className="mt-1 block text-xs text-muted">
                      {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
                    </span>
                  )}
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors group-hover:text-accent">
                    View certificate
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
