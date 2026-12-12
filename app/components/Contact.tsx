import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/portfolio";
import ContactForm from "./ContactForm";
import CopyButton from "./CopyButton";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const directContacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone },
];

const profiles = [
  { label: "GitHub", value: "github.com/Farasat123", href: profile.socials.github, icon: FaGithub },
  { label: "LinkedIn", value: "LinkedIn profile", href: profile.socials.linkedin, icon: FaLinkedin },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 [&>*]:min-w-0">
          <div>
            <SectionHeading
              id="contact"
              eyebrow="Contact"
              title="Let's work together."
              description="Hiring for a software engineering role, need a web application built, or want to collaborate on an AI project? Send a message and I'll get back to you."
              className="!mb-8"
            />

            <Reveal delay={80}>
              <ul className="divide-y divide-line rounded-xl border border-line bg-surface shadow-card">
                {directContacts.map((item) => (
                  <li key={item.label} className="flex items-center gap-4 px-4 py-4 sm:px-5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted">{item.label}</p>
                      <a href={item.href} className="block truncate text-sm font-medium text-fg hover:text-accent">
                        {item.value}
                      </a>
                    </div>
                    <CopyButton value={item.value} label={item.label.toLowerCase()} />
                  </li>
                ))}
                {profiles.map((item) => (
                  <li key={item.label} className="flex items-center gap-4 px-4 py-4 sm:px-5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted">{item.label}</p>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block truncate text-sm font-medium text-fg hover:text-accent"
                      >
                        {item.value}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={120} className="relative">
            <ContactForm fallbackEmail={profile.email} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
