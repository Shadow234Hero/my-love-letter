import HeroSection from "@/components/HeroSection";
import LoveLetter from "@/components/LoveLetter";
import PhotoGallery from "@/components/PhotoGallery";
import ReasonsILoveYou from "@/components/ReasonsILoveYou";
import VideoSection from "@/components/VideoSection";
import Footer from "@/components/Footer";
import MusicPlayer from "@/components/MusicPlayer";

// Placeholder - replace with actual music file path
const MUSIC_SRC = "";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      {MUSIC_SRC && <MusicPlayer src={MUSIC_SRC} />}
      <HeroSection />
      <LoveLetter />
      <PhotoGallery />
      <ReasonsILoveYou />
      <VideoSection />
      <Footer />
    </main>
  );
};

export default Index;
