import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutMe } from "../components/AboutMe";
import { Experience } from "../components/Experience";
import { Contact } from "../components/Contact";
import { Projects } from "../components/Projects";
import { Stack } from "../components/Stack";
import { Footer } from "../components/Footer";
import { useScrollToHash } from "../lib/useScrollToHash";

// Home.jsx
export function Home() {
  useScrollToHash();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

    {/* Navbar */}
    <Navbar />
    {/* Main Content */}
    <main>
        <HeroSection />
        <AboutMe />
        <Projects />
        <Experience />
        <Stack />
        <Contact />
    </main>

    {/* Footer */}

    <Footer />
    {/* Optional: Add a scroll to top button */}
     
    </div>
    );
}
