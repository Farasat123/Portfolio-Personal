import ProjectGrid from "./ProjectGrid";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section border-t border-line bg-bg-subtle/60">
      <div className="container-page">
        <SectionHeading
          id="projects"
          eyebrow="Projects"
          title="Selected work"
          description="Full-stack MERN applications and Python projects, with source code and live demos where available."
        />
        <ProjectGrid />
      </div>
    </section>
  );
}
