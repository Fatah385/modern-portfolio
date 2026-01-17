import { projects } from "@/components/sections/projects/projectData";
import { Button } from "@/components/ui/button";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">
        Projects
        <span className="text-emerald-500">.</span>
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900 p-6 space-y-4 hover:border-emerald-400/50 transition"
          >
            <h3 className="text-lg md:text-xl font-semibold">
              {project.title}
            </h3>

            <p className="text-sm md:text-md text-zinc-400">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-sm rounded-md bg-zinc-800 px-3 py-1"
                >
                  {t}
                </span>
              ))}
            </div>

            <Button
              className="bg-emerald-400 text-zinc-900 hover:bg-emerald-500 hover:scale-105 transition-transform mr-2"
              asChild
            >
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Github
              </a>
            </Button>

            {project.demo && (
              <Button
                className="bg-emerald-400 text-zinc-900 hover:bg-emerald-500 hover:scale-105 transition-transform"
                asChild
              >
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
