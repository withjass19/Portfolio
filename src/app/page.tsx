import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TechMarquee } from "@/components/TechMarquee";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutBento } from "@/components/AboutBento";
import { StackSection } from "@/components/StackSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative overflow-x-clip">
        <Hero />
        <TechMarquee />
        <ProjectsSection />
        <AboutBento />
        <StackSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
