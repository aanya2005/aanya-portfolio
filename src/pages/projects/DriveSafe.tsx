
import { MapPin, AlertTriangle, Database, Navigation } from "lucide-react";
import ProjectLayout from "../../components/project/ProjectLayout";
import ProjectHeader from "../../components/project/ProjectHeader";
import ProjectSection from "../../components/project/ProjectSection";
import ProjectOverview from "../../components/project/ProjectOverview";
import TechStack from "../../components/project/TechStack";
import TechnicalHighlights from "../../components/project/TechnicalHighlights";

import { RoadIcon } from "../../assets";

const DriveSafe = () => {
  return (
    <ProjectLayout>
      <ProjectHeader
        icon={RoadIcon}
        title="DriveSafe"
        subtitle="A location-aware road safety application leveraging millions of historical accident records."
        githubUrl="https://github.com/aanya2005/DriveSafe"
        features={[
          {
            icon: MapPin,
            title: "Real-Time Location Tracking",
            description:
              "Dynamically updates nearby accident information based on the user's current location.",
          },
          {
            icon: AlertTriangle,
            title: "Accident Risk Alerts",
            description:
              "Identifies high-risk areas using historical accident severity data.",
          },
          {
            icon: Database,
            title: "Large-Scale Data Processing",
            description:
              "Processes historical US accident records collected between 2016 and 2023.",
          },
          {
            icon: Navigation,
            title: "Interactive Mapping",
            description:
              "Visualizes nearby accident locations through Google Maps integration.",
          },
        ]}
      />

      <ProjectSection title="Overview">
        <ProjectOverview
          paragraphs={[
            "DriveSafe is a location-aware road safety application designed to increase driver awareness of accident-prone areas through historical traffic accident data.",

            "The application combines a Python and FastAPI backend with a React frontend and Google Maps integration. Accident records are dynamically filtered based on the user's geographical location.",

            "Working with a dataset containing approximately seven million accident records, the project focused on efficient data filtering, responsive map visualization, and location-based risk assessment.",
          ]}
        />
      </ProjectSection>

      <ProjectSection title="Technology Stack">
        <TechStack
          technologies={[
            "Python",
            "FastAPI",
            "Pandas",
            "React",
            "TypeScript",
            "Google Maps API",
            "REST APIs",
            "Geolocation",
          ]}
        />
      </ProjectSection>

      <ProjectSection title="Technical Highlights">
        <TechnicalHighlights
          highlights={[
            "Worked with approximately seven million historical US traffic accident records.",
            "Implemented geographical radius-based filtering using Python and Pandas.",
            "Calculated average accident severity within a one-mile radius to generate risk alerts.",
            "Integrated continuous user location updates with interactive Google Maps visualization.",
            "Addressed performance challenges associated with rendering large geographical datasets.",
            "Designed a responsive interface that limits unnecessary map clutter on mobile devices.",
          ]}
        />
      </ProjectSection>
    </ProjectLayout>
  );
};

export default DriveSafe;
