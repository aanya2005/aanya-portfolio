
import { CalendarCheck, Users, RefreshCw, Database } from "lucide-react";
import ProjectLayout from "../../components/project/ProjectLayout";
import ProjectHeader from "../../components/project/ProjectHeader";
import ProjectSection from "../../components/project/ProjectSection";
import ProjectOverview from "../../components/project/ProjectOverview";
import TechStack from "../../components/project/TechStack";
import TechnicalHighlights from "../../components/project/TechnicalHighlights";

import { CalendarIcon } from "../../assets";

const ConsultationReservation = () => {
  return (
    <ProjectLayout>
      <ProjectHeader
        icon={CalendarIcon}
        title="UCI Consultation Reservation System"
        subtitle="A full-stack booking platform designed to streamline university group consultations."
        githubUrl=""
        features={[
          {
            icon: CalendarCheck,
            title: "Session Booking",
            description:
              "Allows students to browse consultation sessions and reserve available time slots.",
          },
          {
            icon: Users,
            title: "Capacity Management",
            description:
              "Manages session availability across six consultation sessions with 20 spots each.",
          },
          {
            icon: RefreshCw,
            title: "Reservation Management",
            description:
              "Enables students to modify or cancel existing reservations.",
          },
          {
            icon: Database,
            title: "Database Persistence",
            description:
              "Maintains reservation records using a cloud-hosted PostgreSQL database.",
          },
        ]}
      />

      <ProjectSection title="Overview">
        <ProjectOverview
          paragraphs={[
            "Developed for a university group consultation workflow at UC Irvine, this platform replaces manual scheduling with a centralized, self-service reservation system.",

            "Students can browse available sessions, reserve a time slot, and manage their existing reservations through a simple and intuitive interface.",

            "The system is designed to accommodate 120 reservation spots across six sessions, simplifying scheduling and reducing administrative coordination. The production deployment uses PostgreSQL for persistent reservation storage.",
          ]}
        />
      </ProjectSection>

      <ProjectSection title="Technology Stack">
        <TechStack
          technologies={[
            "JavaScript",
            "Node.js",
            "PostgreSQL",
            "Neon",
            "Drizzle ORM",
            "HTML",
            "CSS",
            "REST APIs",
            "Vercel",
          ]}
        />
      </ProjectSection>

      <ProjectSection title="Technical Highlights">
        <TechnicalHighlights
          highlights={[
            "Designed a full-stack reservation platform addressing a real university scheduling problem.",
            "Implemented capacity-based booking logic across multiple consultation sessions.",
            "Developed reservation creation, modification, and cancellation workflows.",
            "Integrated cloud-hosted PostgreSQL for persistent reservation management.",
            "Separated local development data from production database storage.",
            "Configured and deployed the application using Vercel and Neon PostgreSQL.",
          ]}
        />
      </ProjectSection>
    </ProjectLayout>
  );
};

export default ConsultationReservation;
