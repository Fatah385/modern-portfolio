import type { IconType } from "react-icons";

import { FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { SiTypescript } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiShadcnui } from "react-icons/si";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";

export type IconCConfig = {
  icon: IconType;
  props?: React.ComponentProps<IconType>;
};

export const icons = {
  react: {
    icon: FaReact,
    props: {
      className: "text-sky-400",
      size: 20,
    },
  },
  javascript: {
    icon: IoLogoJavascript,
    props: {
      className: "text-yellow-400",
      size: 20,
    },
  },
  typescript: {
    icon: SiTypescript,
    props: {
      className: "text-blue-400",
      size: 20,
    },
  },
  tailwindcss: {
    icon: RiTailwindCssFill,
    props: {
      className: "text-teal-400",
      size: 20,
    },
  },
  shadcnui: {
    icon: SiShadcnui,
    props: {
      className: "text-emerald-400",
      size: 20,
    },
  },
  html5: {
    icon: FaHtml5,
    props: {
      className: "text-orange-400",
      size: 20,
    },
  },
  css3alt: {
    icon: FaCss3Alt,
    props: {
      className: "text-blue-400",
      size: 20,
    },
  },
} satisfies Record<string, IconCConfig>;
