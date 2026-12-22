import ProjectsIndex from "@/components/ProjectsIndex";
import { getProjectsMetadata } from "@/lib/project-metadata";

export const metadata = getProjectsMetadata("pt");

export default function ProjectsPage() {
  return <ProjectsIndex />;
}
