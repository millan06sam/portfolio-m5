export default function ProjectCard({ project }) {
  return (
    <article className="flex flex-col motion-safe:animate-fade-up gap-4 border-2 border-dashed border-blueprint bg-paper p-6 hover:border-solid dark:border-paper dark:bg-blueprint-deep">
      <div className="flex items-center justify-between font-display text-xs">
        <span className="text-marker dark:text-marker-light">
          {project.code} · {project.year}
        </span>
        <span className="border border-blueprint px-2 py-1 uppercase dark:border-paper">
          {project.type === "uni" ? "Uni" : "Personal"}
        </span>
      </div>

      <h3 className="font-display text-xl font-semibold">{project.title}</h3>
      <p className="leading-relaxed">{project.description}</p>

      <ul className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="bg-blueprint px-2 py-1 font-display text-xs text-paper dark:bg-paper dark:text-blueprint"
          >
            {tech}
          </li>
        ))}
      </ul>

      <a
        href={project.link}
        className="group mt-auto font-display text-sm underline hover:text-marker focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:hover:text-marker-light dark:focus-visible:ring-marker-light"
      >
        View plans{" "}
        <span
          aria-hidden="true"
          className="inline-block motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
        >
          →
        </span>
        <span className="sr-only"> for {project.title}</span>
      </a>
    </article>
  );
}