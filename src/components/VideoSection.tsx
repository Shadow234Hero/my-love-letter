import { Heart, Play } from "lucide-react";
import video1 from "@/assets/video1.mp4";
import video2 from "@/assets/video2.mp4";

const videos = [
  { src: video1, caption: "A moment I treasure 💕" },
  { src: video2, caption: "Making memories with you 🥰" },
];

const VideoSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Play className="w-8 h-8 text-primary mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Our Beautiful Moments
          </h2>
          <p className="text-muted-foreground mt-4">
            Every second with you is a memory I cherish
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((video, index) => (
            <div key={index} className="relative group">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <video
                  src={video.src}
                  controls
                  className="w-full aspect-[9/16] object-cover"
                  playsInline
                />
              </div>
              <div className="mt-4 text-center">
                <p className="text-foreground font-medium flex items-center justify-center gap-2">
                  <Heart className="w-4 h-4 text-primary fill-primary" />
                  {video.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
