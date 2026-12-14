import { useState } from "react";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark")
  );

  function toggleTheme() {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle("dark", nextIsDark);
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    setIsDark(nextIsDark);
  }

    return (
    <header className="sticky top-0 z-10 border-b-2 border-dashed border-blueprint bg-paper dark:border-paper dark:bg-blueprint">
      <nav className="mx-auto flex max-w-6xl items-center justify-end px-6 py-3 md:justify-between">
        <ul className="hidden gap-6 font-display text-sm md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-marker focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:hover:text-marker-light dark:focus-visible:ring-marker-light"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="font-display text-sm font-semibold hover:text-marker focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:hover:text-marker-light dark:focus-visible:ring-marker-light"
          >
            Samuel Millan Benedi
            <span className="hidden font-normal sm:inline"> — Portfolio</span>
          </a>

          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="size-11 cursor-pointer border-2 border-blueprint font-display motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 hover:bg-blueprint hover:text-paper focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker dark:border-paper dark:hover:bg-paper dark:hover:text-blueprint dark:shadow-marker-light dark:focus-visible:ring-marker-light"
          >
            <span className="inline-block motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45">
              {isDark ? "☀" : "☾"}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}