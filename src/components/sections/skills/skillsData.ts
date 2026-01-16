import { icons } from "./icons";

export type SkillItem = {
  text: string;
  iconKey: keyof typeof icons;
};

export const skillsData: SkillItem[] = [
  {
    text: "HTML5",
    iconKey: "html5",
  },
  {
    text: "CSS3",
    iconKey: "css3alt",
  },
  {
    text: "React",
    iconKey: "react",
  },
  {
    text: "JavaScript",
    iconKey: "javascript",
  },
  {
    text: "TypeScript",
    iconKey: "typescript",
  },
  {
    text: "Tailwind CSS",
    iconKey: "tailwindcss",
  },
  {
    text: "shadcn/ui",
    iconKey: "shadcnui",
  },
];
