import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { ResearchAndCertifications } from './components/ResearchAndCertifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Reveal } from './components/Reveal';

export function App() {
  return (
    <div className="panther-theme min-h-screen text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Reveal>
          <About />
        </Reveal>
        <Reveal delayMs={50}>
          <Skills />
        </Reveal>
        <Reveal delayMs={50}>
          <Projects />
        </Reveal>
        <Reveal delayMs={50}>
          <Education />
        </Reveal>
        <Reveal delayMs={50}>
          <ResearchAndCertifications />
        </Reveal>
        <Reveal delayMs={50}>
          <Contact />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}

export default App;
