import ProjectsIndex from "@/components/ProjectsIndex";
import { getProjectsMetadata } from "@/lib/project-metadata";

export const metadata = getProjectsMetadata("en");

export default function ProjectsPage() {
  return <ProjectsIndex />;
}
