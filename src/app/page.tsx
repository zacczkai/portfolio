import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Institutional from "@/components/Institutional";
import Navbar from "@/components/Navbar";
import Personal from "@/components/Personal";
import PhotosTeaser from "@/components/photos/PhotosTeaser";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-sala text-projetor">
      <Navbar />
      <Hero />
      <Institutional />
      <Personal />
      <About />
      <PhotosTeaser />
      <Contact />
    </main>
  );
}
