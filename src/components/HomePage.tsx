import About from "@/components/About";
import Contact from "@/components/Contact";
import DesignSection from "@/components/DesignSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PhotosTeaser from "@/components/photos/PhotosTeaser";
import VideoSection from "@/components/VideoSection";
import type { Language } from "@/data/projects";
import { getPersonSchema } from "@/lib/person-schema";
import { getTeaserPhotos } from "@/lib/photo-teaser";

export default function Home({ language }: { language: Language }) {
  return (
    <main className="relative min-h-screen bg-sala text-projetor">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getPersonSchema(language)).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <Hero />
      <VideoSection />
      <DesignSection />
      <PhotosTeaser photos={getTeaserPhotos()} />
      <About />
      <Contact />
    </main>
  );
}
