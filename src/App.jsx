function toggleTheme() {
  document.documentElement.classList.toggle("dark");
}

export default function App() {
  return (
    <main className="min-h-screen bg-paper bg-grid p-8 text-blueprint dark:bg-blueprint dark:bg-grid-dark dark:text-paper">
      <p className="font-display text-sm text-marker dark:text-marker-light">
        PORTFOLIO
      </p>
      <h1 className="font-display text-4xl font-semibold">Testtting</h1>

      <div className="mt-6 max-w-sm border-2 border-dashed border-blueprint p-4 dark:border-paper dark:bg-blueprint-deep">
        <p>testing testing</p>
      </div>

      <button
        onClick={toggleTheme}
        className="mt-6 cursor-pointer border-2 border-blueprint px-4 py-2 font-display dark:border-paper"
      >
        Toggle theme
      </button>
    </main>
  );
}