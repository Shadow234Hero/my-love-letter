import HeroSection from "@/components/HeroSection";
import LoveLetter from "@/components/LoveLetter";
import PhotoGallery from "@/components/PhotoGallery";
import ReasonsILoveYou from "@/components/ReasonsILoveYou";
import VideoSection from "@/components/VideoSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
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
