import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { navItems, profile } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg-subtle">
      <div className="container-page py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-base font-semibold text-fg">{profile.name}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{profile.roles.join(" · ")}</p>
            <ul className="mt-5 flex gap-2" aria-label="Social profiles">
              <li>
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
                  <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-2.5 text-sm sm:grid-cols-4 sm:gap-x-10">
              {navItems.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-muted transition-colors hover:text-fg">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
