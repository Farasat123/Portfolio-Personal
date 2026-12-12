import type { CSSProperties } from "react";
import { skillGroups, type SkillColor } from "../data/skills";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** Brand colour as CSS variables, so light/dark variants switch with the theme. */
function iconColor(color?: SkillColor): { className: string; style?: CSSProperties } {
  if (!color) return { className: "text-fg" };
  if (color === "accent") return { className: "text-accent" };
  const [light, dark] = typeof color === "string" ? [color, color] : color;
  return {
    className: "text-(--brand-light) dark:text-(--brand-dark)",
    style: { "--brand-light": light, "--brand-dark": dark } as CSSProperties,
  };
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading
          id="skills"
          eyebrow="Skills"
          title="Technical toolkit"
          description="The languages, frameworks and tools I use to design, build, test and ship software."
        />

        <div className="gap-5 sm:columns-2 lg:columns-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} delay={(index % 3) * 70} className="mb-5 break-inside-avoid">
              <article className="card-interactive p-5 sm:p-6">
                <header className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent">
                    <group.icon className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <h3 className="text-base font-semibold text-fg">{group.category}</h3>
                  <span className="ml-auto font-mono text-xs text-muted" aria-label={`${group.skills.length} skills`}>
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </header>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const { className, style } = iconColor(skill.color);
                    return (
                      <li
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-2 px-2.5 py-1.5 text-[13px] font-medium text-fg-2"
                      >
                        <span className={`inline-flex ${className}`} style={style}>
                          <skill.icon className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        {skill.name}
                      </li>
                    );
                  })}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
