import { Heart, Star, Sparkles, Sun, Moon, Coffee, Music, Smile } from "lucide-react";

const reasons = [
  { icon: Smile, text: "Your beautiful smile that lights up every room" },
  { icon: Heart, text: "The way you care for everyone around you" },
  { icon: Star, text: "How you make even ordinary moments feel magical" },
  { icon: Sparkles, text: "Your incredible strength and resilience" },
  { icon: Sun, text: "The warmth you bring into my life every day" },
  { icon: Moon, text: "Late night talks that I never want to end" },
  { icon: Coffee, text: "How you make everything feel like home" },
  { icon: Music, text: "The way you dance when you think no one is watching" },
];

const ReasonsILoveYou = () => {
  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Star className="w-8 h-8 text-primary mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Reasons I Love You
          </h2>
          <p className="text-muted-foreground mt-4">
            There are infinite reasons, but here are just a few...
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 bg-accent/30 rounded-lg border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-md group"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <reason.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-foreground font-medium pt-2">{reason.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground italic">
            "And a million more reasons that words could never capture..."
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReasonsILoveYou;
