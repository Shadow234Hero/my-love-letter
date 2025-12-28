import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MusicPlayerProps {
  src: string;
}

const MusicPlayer = ({ src }: MusicPlayerProps) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Attempt autoplay
    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Autoplay was prevented, user needs to interact
          setIsPlaying(false);
        });
    }
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isPlaying) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }

    audio.muted = !audio.muted;
    setIsMuted(!isMuted);
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />
      <Button
        onClick={toggleMute}
        variant="outline"
        size="icon"
        className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 bg-primary/90 hover:bg-primary border-none shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110"
        aria-label={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6 text-primary-foreground" />
        ) : (
          <Volume2 className="w-6 h-6 text-primary-foreground animate-pulse" />
        )}
      </Button>
    </>
  );
};

export default MusicPlayer;
