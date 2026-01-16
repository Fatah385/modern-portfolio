import { icons } from "./icons";
import { skillsData } from "./skillsData";

function SkillCard({
  text,
  iconKey,
}: {
  text: string;
  iconKey: keyof typeof icons;
}) {
  const { icon: Icon, props } = icons[iconKey];
  return (
    <div className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-md md:text-lg text-zinc-300 hover:border-emerald-400/50 transition">
      <Icon {...props} />
      <span>{text}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-2xl md:text-3xl font-bold mb-10 md:text-center">
        Skills<span className="text-emerald-400">.</span>
      </h2>
      <div className="flex flex-wrap gap-3 justify-center">
        {skillsData.map((skill) => (
          <SkillCard
            key={skill.text}
            text={skill.text}
            iconKey={skill.iconKey}
          />
        ))}
      </div>
    </section>
  );
}
