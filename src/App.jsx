import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";

export default function App() {
  return (
    <div className="min-h-screen bg-paper bg-grid text-blueprint dark:bg-blueprint dark:bg-grid-dark dark:text-paper">
      <Navbar />
      <main>
        <Hero />
        <Projects />
      </main>
    </div>
  );
}