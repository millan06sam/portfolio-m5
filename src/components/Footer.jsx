const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t-2 border-dashed border-blueprint dark:border-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 font-display text-sm sm:flex-row sm:justify-between">
        <p>© {year} Samuel Millan Benedi</p>
        <p>Made with React and Tailwind CSS</p>
      </div>
    </footer>
  );
}