import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import { CursorProvider } from "./context/CursorContext";

function App() {
  return (
    <CursorProvider>
      <main className="bg-zinc-950 min-h-screen text-zinc-100 selection:bg-zinc-700 selection:text-white">
        <CustomCursor />
        <Navbar />
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </CursorProvider>
  );
}

export default App;
