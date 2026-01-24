import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden selection:bg-electric-blue selection:text-black">
      <Hero />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}
