import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LiveBackground } from "./components/LiveBackground";
import { Marquee } from "./components/Marquee";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Education } from "./sections/Education";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Creative } from "./sections/Creative";
import { Journey } from "./sections/Journey";
import { FindMeOnline } from "./sections/FindMeOnline";
import { Contact } from "./sections/Contact";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-violet focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <LiveBackground />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Creative />
        <Journey />
        <FindMeOnline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
