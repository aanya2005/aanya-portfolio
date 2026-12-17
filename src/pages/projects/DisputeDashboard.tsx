
import { LayoutDashboard, ListChecks, ShieldCheck, BarChart3 } from "lucide-react";
import ProjectLayout from "../../components/project/ProjectLayout";
import ProjectHeader from "../../components/project/ProjectHeader";
import ProjectSection from "../../components/project/ProjectSection";
import ProjectOverview from "../../components/project/ProjectOverview";
import TechStack from "../../components/project/TechStack";
import TechnicalHighlights from "../../components/project/TechnicalHighlights";

import { ChartIcon } from "../../assets";

const DisputeDashboard = () => {
  return (
    <ProjectLayout>
      <ProjectHeader
        icon={ChartIcon}
        title="AI Dispute Management Dashboard"
        subtitle="An enterprise dashboard prototype for intelligent dispute resolution, financial risk analysis, and operational decision-making."
        githubUrl="https://github.com/aanya2005/Dispute_Management-_Dashboard"
        features={[
          {
            icon: LayoutDashboard,
            title: "Dispute Prioritization",
            description:
              "Organizes financial disputes based on priority, monetary exposure, aging, and resolution status.",
          },
          {
            icon: ListChecks,
            title: "AI Recommendation Interface",
            description:
              "Presents illustrative AI recommendations, confidence scores, and proposed resolution outcomes.",
          },
          {
            icon: ShieldCheck,
            title: "Human-in-the-Loop Review",
            description:
              "Incorporates human approval checkpoints for consequential financial decisions.",
          },
          {
            icon: BarChart3,
            title: "Business Impact Analytics",
            description:
              "Visualizes operational performance, revenue exposure, and recurring dispute root causes.",
          },
        ]}
      />

      <ProjectSection title="Overview">
        <ProjectOverview
          paragraphs={[
            "The AI Dispute Management Dashboard is an enterprise application prototype designed to explore how finance operations teams can streamline customer dispute resolution and improve visibility into financial risk.",

            "The platform combines a centralized dispute queue with financial exposure visualization, AI recommendation interfaces, and human-in-the-loop approval workflows.",

            "An interactive business impact reporting module allows users to explore resolution timelines, operational bottlenecks, and recurring root causes. The prototype uses demonstration data to illustrate potential enterprise workflows and business outcomes.",
          ]}
        />
      </ProjectSection>

      <ProjectSection title="Technology Stack">
        <TechStack
          technologies={[
            "React",
            "TypeScript",
            "Next.js",
            "Vinext",
            "Vite",
            "Node.js",
            "CSS",
            "Data Visualization",
          ]}
        />
      </ProjectSection>

      <ProjectSection title="Technical Highlights">
        <TechnicalHighlights
          highlights={[
            "Designed an enterprise dispute resolution command center with interactive KPI visualizations.",
            "Developed a prioritized dispute management interface incorporating financial exposure and case aging.",
            "Designed AI recommendation interfaces with confidence indicators and human approval checkpoints.",
            "Implemented dynamic reporting filters for time period, region, customer segment, and dispute category.",
            "Visualized resolution trends, financial risk, operational bottlenecks, and root-cause analysis.",
            "Translated complex financial workflows into an accessible, decision-oriented user experience using demonstration data.",
          ]}
        />
      </ProjectSection>
    </ProjectLayout>
  );
};

export default DisputeDashboard;
