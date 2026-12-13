const details = [
  { label: "Made by", value: "Samuel Millan Benedi" },
  { label: "Degree", value: "Software Engineer, U-tad" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-section md:flex-row md:items-center md:justify-between"
    >
      <div className="max-w-xl motion-safe:animate-fade-up">
        <p className="font-display text-sm text-marker dark:text-marker-light">
          PORTFOLIO
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold md:text-6xl">
          Samuel Millan Benedi
        </h1>
        <p className="mt-4 text-lg leading-relaxed">
          Projects
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="bg-blueprint px-5 py-3 font-display text-paper hover:bg-blueprint-deep focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:bg-paper dark:text-blueprint dark:hover:bg-marker-light dark:focus-visible:ring-marker-light"
          >
            See projects
          </a>
          <a
            href="https://github.com/"
            className="border-2 border-dashed border-blueprint px-5 py-3 font-display hover:border-solid focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:border-paper dark:focus-visible:ring-marker-light"
          >
            GitHub
          </a>
        </div>
      </div>

      <dl className="w-full motion-safe:animate-fade-up-late border-x-2 border-t-2 border-blueprint bg-paper text-sm md:max-w-sm dark:border-paper dark:bg-blueprint-deep">
        {details.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-2 border-b-2 border-blueprint dark:border-paper"
          >
            <dt className="border-r-2 border-blueprint p-3 font-display text-marker dark:border-paper dark:text-marker-light">
              {item.label}
            </dt>
            <dd className="p-3">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}