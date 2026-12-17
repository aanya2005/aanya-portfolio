
import { Gamepad2, MapPin, Timer, Palette } from "lucide-react";
import ProjectLayout from "../../components/project/ProjectLayout";
import ProjectHeader from "../../components/project/ProjectHeader";
import ProjectSection from "../../components/project/ProjectSection";
import ProjectOverview from "../../components/project/ProjectOverview";
import TechStack from "../../components/project/TechStack";
import TechnicalHighlights from "../../components/project/TechnicalHighlights";

import { GameIcon } from "../../assets";

const PetrRun = () => {
  return (
    <ProjectLayout>
      <ProjectHeader
        icon={GameIcon}
        title="PetrRun"
        subtitle="A GeoGuessr-inspired campus speedrunning game built at the 2025 GitHub/UCI Summer Hackathon."
        githubUrl="https://github.com/aanya2005/PetrRun"
        features={[
          {
            icon: Gamepad2,
            title: "Interactive Gameplay",
            description:
              "Challenges players to identify campus locations and navigate toward them.",
          },
          {
            icon: MapPin,
            title: "Campus-Based Exploration",
            description:
              "Recreates the UC Irvine campus experience through interactive mapping.",
          },
          {
            icon: Timer,
            title: "Competitive Speedrunning",
            description:
              "Encourages players to find efficient routes and reach destinations in the shortest time.",
          },
          {
            icon: Palette,
            title: "Custom Visual Experience",
            description:
              "Combines original sticker artwork, animations, and campus-inspired game design.",
          },
        ]}
      />

      <ProjectSection title="Overview">
        <ProjectOverview
          paragraphs={[
            "PetrRun is an interactive browser-based game developed during the 2025 GitHub/UCI Summer Hackathon, inspired by UC Irvine's popular Petr sticker drop tradition.",

            "Drawing inspiration from GeoGuessr, the game challenges players to identify a campus location from an image and navigate toward it as quickly as possible while considering terrain and route efficiency.",

            "The project combines interactive mapping, browser-based graphics, animations, and original artwork to create a playful experience centered around UCI campus culture.",
          ]}
        />
      </ProjectSection>

      <ProjectSection title="Technology Stack">
        <TechStack
          technologies={[
            "React",
            "TypeScript",
            "Vite",
            "Three.js",
            "React Three Fiber",
            "Leaflet",
            "OGL",
            "GSAP",
            "Tailwind CSS",
            "React Router",
          ]}
        />
      </ProjectSection>

      <ProjectSection title="Technical Highlights">
        <TechnicalHighlights
          highlights={[
            "Collaborated on an interactive campus exploration game during the GitHub/UCI Summer Hackathon.",
            "Combined Leaflet-based mapping with browser graphics and animation libraries.",
            "Designed timed gameplay mechanics centered around location identification and route selection.",
            "Integrated custom sticker artwork, animations, and background audio.",
            "Developed a campus-specific game experience within a collaborative hackathon environment.",
          ]}
        />
      </ProjectSection>
    </ProjectLayout>
  );
};

export default PetrRun;
