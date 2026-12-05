import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LiveBackground } from "./components/LiveBackground";
import { Marquee } from "./components/Marquee";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Creative } from "./sections/Creative";
import { Journey } from "./sections/Journey";
import { Hobbies } from "./sections/Hobbies";
import { FindMeOnline } from "./sections/FindMeOnline";
import { Contact } from "./sections/Contact";
import { LanguageProvider, useLang } from "./i18n/LanguageContext";
import { ui } from "./i18n/ui";
import { MotionConfig } from "framer-motion";

function Page() {
  const { t } = useLang();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:font-bold focus:text-night"
      >
        {t(ui.common.skip)}
      </a>
      <LiveBackground />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Creative />
        <Journey />
        <Hobbies />
        <FindMeOnline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      {/* framer-motion follows the OS "reduce motion" setting for every motion.* element (review finding #4) */}
      <MotionConfig reducedMotion="user">
        <Page />
      </MotionConfig>
    </LanguageProvider>
  );
}
