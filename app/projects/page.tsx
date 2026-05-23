import { Navbar } from "../../components/Navbar";
import { ProjectsSection } from "../../components/ProjectsSection";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      {/* We add a wrapper to ensure it is displayed well when isolated */}
      <div className="pt-20">
        <ProjectsSection />
      </div>
    </>
  );
}
