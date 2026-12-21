import Loader from "@/components/portfolio/Loader";
import SmoothScroll from "@/components/portfolio/SmoothScroll";
import AuroraBackground from "@/components/portfolio/AuroraBackground";
import ScrollProgress from "@/components/portfolio/ScrollProgress";
import CursorGlow from "@/components/portfolio/CursorGlow";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Journey from "@/components/portfolio/Journey";
import LedgerScene from "@/components/portfolio/LedgerScene";
import Project from "@/components/portfolio/Project";
import Skills from "@/components/portfolio/Skills";
import Experience from "@/components/portfolio/Experience";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <AuroraBackground />
      <div className="atmosphere" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />

      <main id="main" className="relative z-10" tabIndex={-1}>
        <Hero />
        <About />
        <Journey />
        <LedgerScene />
        <Project />
        <Skills />
        <Experience />
        <Contact />
        <Footer />
      </main>

      <div className="grain" aria-hidden="true" />
    </>
  );
}