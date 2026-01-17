import Contact from "@/components//sections/contact/Contact";
import Hero from "@/components/sections/About";
import Projects from "@/components/sections/projects/Projects";
import Skills from "@/components/sections/skills/Skills";

export default function Home() {
  return (
    <div id="home">
      <Hero />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}
