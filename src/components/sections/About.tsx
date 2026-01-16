import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <div className="max-w-2xl space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          Hello I'm Yahya
          <span className="block text-emerald-400">A Frontend Developer.</span>
        </h2>

        <p className="text-zinc-400 text-md md:text-lg">
          I build responsive and clean web applications using React, TypeScript,
          Tailwind CSS, and modern UI libraries.
        </p>

        <div className="flex gap-4">
          <Button
            className="bg-zinc-800 hover:bg-emerald-500 hover:scale-105 transition-transform"
            size="lg"
            asChild
          >
            <a href="#projects">View Projects</a>
          </Button>
          <Button
            variant="outline"
            className="text-zinc-800 hover:scale-105 transition-transform "
            size="lg"
            asChild
          >
            <a href="#contact">Contact Me</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
