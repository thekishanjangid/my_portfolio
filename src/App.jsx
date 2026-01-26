import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import StarryBackground from "./components/StarryBackground";
import ParticleField from "./components/ParticleField";
import { CursorProvider } from "./context/CursorContext";

function App() {
  return (
    <CursorProvider>
      <main className="relative bg-transparent min-h-screen text-zinc-100 selection:bg-neon-purple/30 selection:text-white overflow-x-hidden">
        {/* Animated Backgrounds */}
        <StarryBackground />
        <ParticleField />

        {/* UI Components */}
        <CustomCursor />
        <Navbar />

        {/* Main Content Sections */}
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </CursorProvider>
  );
}

export default App;
