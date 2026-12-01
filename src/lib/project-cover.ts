import { getPosterTime, type Project } from "@/data/projects";
import { getCloudinaryPosterUrl } from "@/lib/cloudinary";

export function getProjectCover(project: Project, videoWidth: number) {
  if (project.media.kind === "video") {
    return getCloudinaryPosterUrl(project.media.sourceUrl, getPosterTime(project.media), videoWidth);
  }
  return project.media.kind === "gallery" ? project.media.images[0].src : project.media.image.src;
}
