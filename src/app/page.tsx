import HeroSection from "./_components/hero";
import AboutSection from "./_components/about";
import ProjectSection from "./_components/project";
import SkillSection from "./_components/skill";
import ContactSection from "./_components/contact";
import { profile, projects, skills } from "@/data";

export default function Portfolio() {
  return (
    <>
      <HeroSection profile={profile} projectCount={projects.length} />

      {/* About Section */}
      <AboutSection profile={profile} />

      {/* Projects Section */}
      <ProjectSection projects={projects} />

      {/* Skills Section */}
      <SkillSection skills={skills} />

      {/* Contact Section */}
      <ContactSection profile={profile} />
    </>
  );
}
