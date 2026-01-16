export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Weather App",
    description:
      "A simple weather app using api. Fetches and displays current weather data for any city.",
    tech: ["React", "Tailwind CSS", "OpenWeatherMap API"],
    github: "https://github.com/Fatah385/weather-app",
    demo: "https://weather-app-six-omega-78.vercel.app/",
  },
  {
    title: "Todo App",
    description:
      "A task management app to create, edit, and delete tasks with a clean UI.",
    tech: ["React", "TypeScript", "CSS"],
    github: "https://github.com/Fatah385/todo-app",
  },
];
