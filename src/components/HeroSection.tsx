import { Heart } from "lucide-react";
import photo1 from "@/assets/photo1.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 py-20">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-primary/20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              fontSize: `${12 + Math.random() * 24}px`,
            }}
            size={12 + Math.random() * 24}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="mb-8 relative inline-block">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary/30 shadow-xl mx-auto animate-fade-in">
            <img
              src={photo1}
              alt="My love"
              className="w-full h-full object-cover"
            />
          </div>
          <Heart className="absolute -bottom-2 -right-2 w-12 h-12 text-primary fill-primary animate-pulse" />
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 animate-fade-in">
          Happy New Year <span className="text-primary">PRIJI</span> (BADMOSH)
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto animate-fade-in">
          Pta Nhi Kya Krta Rehta Hoon😭🥲🤭
          Some Small Efforts To Make You Blush And Wish🤭🎀
        </p>

        <div className="mt-10 animate-bounce">
          <Heart className="w-8 h-8 text-primary mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
