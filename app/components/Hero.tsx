import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { experience, profile } from "../data/portfolio";

// Only show the resume button when public/resume.pdf exists (checked at build time).
const hasResume = existsSync(join(process.cwd(), "public", profile.resumeUrl));

const latest = { company: experience[0].company, ...experience[0].roles[0] };

const socialLinks = [
  { label: "GitHub", href: profile.socials.github, icon: FaGithub, external: true },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: FaLinkedin, external: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail, external: false },
];

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative overflow-hidden pt-24 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0" />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="animate-fade-up font-mono text-sm text-muted">
            Hi, I&apos;m <span className="font-medium text-fg">{profile.name}</span>
          </p>

          <ul
            aria-label="Roles"
            className="animate-fade-up mt-5 flex flex-wrap gap-x-3 gap-y-2 text-sm font-medium text-fg-2"
            style={{ "--delay": "60ms" } as React.CSSProperties}
          >
            {profile.roles.map((role, index) => (
              <li key={role} className="flex items-center gap-3">
                {index > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line-strong" />}
                {role}
              </li>
            ))}
          </ul>

          <h1
            id="home-title"
            className="animate-fade-up mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-fg sm:text-5xl lg:text-[3.5rem]"
            style={{ "--delay": "120ms" } as React.CSSProperties}
          >
            Building scalable web applications &amp;{" "}
            <span className="text-accent">intelligent digital solutions.</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
            style={{ "--delay": "180ms" } as React.CSSProperties}
          >
            {profile.intro}
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-3"
            style={{ "--delay": "240ms" } as React.CSSProperties}
          >
            <a href="#projects" className="btn-primary group">
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            {hasResume && (
              <a href={profile.resumeUrl} download className="btn-secondary">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            )}
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
          </div>

          <div
            className="animate-fade-up mt-10 flex items-center gap-4"
            style={{ "--delay": "300ms" } as React.CSSProperties}
          >
            <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
            <ul className="flex items-center gap-2" aria-label="Social profiles">
              {socialLinks.map(({ label, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="icon-btn"
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="animate-fade-up order-1 mx-auto w-full max-w-[250px] sm:max-w-[340px] lg:order-2 lg:max-w-[400px]" style={{ "--delay": "100ms" } as React.CSSProperties}>
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-3 translate-x-3 translate-y-3 rounded-2xl border border-line-strong sm:-inset-4 sm:translate-x-4 sm:translate-y-4" />
            <div className="relative aspect-[1221/1280] overflow-hidden rounded-2xl border border-line bg-bg-subtle shadow-lift">
              <Image
                src={profile.image}
                alt={`Portrait of ${profile.name}`}
                fill
                preload
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 340px, 250px"
                className="object-cover"
              />
            </div>

            <div className="card absolute -bottom-6 left-1/2 w-max -translate-x-1/2 px-4 py-3 whitespace-nowrap sm:-left-6 sm:w-auto sm:translate-x-0 lg:-left-10">
              <p className="font-mono text-[11px] tracking-wide text-muted uppercase">Latest role</p>
              <p className="mt-1 text-sm font-semibold text-fg">{latest.title}</p>
              <p className="text-sm text-muted">
                {latest.company} · {latest.period}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
