import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

const filters = [
  { value: "all", label: "All" },
  { value: "uni", label: "University" },
  { value: "personal", label: "Personal" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.type === filter);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-section">
      <h2 className="font-display text-3xl font-semibold md:text-4xl">
        My projects
      </h2>

      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((option) => (
          <button
            key={option.value}
            onClick={() => setFilter(option.value)}
            aria-pressed={filter === option.value}
            className={`min-h-11 cursor-pointer border-2 border-blueprint px-4 font-display text-sm motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:border-paper dark:shadow-marker-light dark:focus-visible:ring-marker-light ${
              filter === option.value
                ? "bg-blueprint text-paper dark:bg-paper dark:text-blueprint"
                : "border-dashed bg-paper hover:border-solid dark:bg-blueprint-deep"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div key={filter} className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}