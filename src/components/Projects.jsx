import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-section">
      <p className="font-display text-sm text-marker dark:text-marker-light">
        PROJECTS
      </p>
      <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
        My projects
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}