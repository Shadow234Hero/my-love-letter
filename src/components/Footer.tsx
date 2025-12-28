import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 px-4 bg-primary/5">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <Heart className="w-16 h-16 text-primary fill-primary mx-auto animate-pulse" />
        </div>
        
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
          At The End, Happiest Year😊
        </h2>
        
        <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
          Kuch Faltu Lga Ho Toh Maaf Krna But Just Wanna Say That 
          You Are The Best Enjoy This Year With HAPPINESS😊🎀
        </p>
        
        <div className="flex items-center justify-center gap-2 text-primary">
          <Heart className="w-4 h-4 fill-primary" />
          <span className="font-medium">Forever & Always</span>
          <Heart className="w-4 h-4 fill-primary" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
