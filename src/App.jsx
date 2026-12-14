import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-b from-paper to-paper-shade text-blueprint dark:from-blueprint dark:to-blueprint-night dark:text-paper">
      <div className="min-h-screen bg-grid dark:bg-grid-dark">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}