import { Heart, Star, Sparkles, Sun, Moon, Coffee, Music, Smile } from "lucide-react";

const reasons = [
  { icon: Smile, text: "Tu Itni Acchi Ldki H..." },
  { icon: Heart, text: "Dil KI Kitni Sacchi Aur Pyaari H" },
  { icon: Star, text: "Tu Toh Ek Star H Whom I Wanted To Shine Forever" },
  { icon: Sparkles, text: "Tera Badmoshi Wala Roop Bhi Mst H" },
  { icon: Sun, text: "The warmth you bring into my life every day" },
  { icon: Moon, text: "Tu Toh Chand se bhi jyada sundrr h yaawr😭😭" },
  { icon: Coffee, text: "Acche Se Compliment Dena Nhi Aata 🥲" },
  { icon: Music, text: "Bs Bs Jyada Khush Mt Ho" },
];

const ReasonsILoveYou = () => {
  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Star className="w-8 h-8 text-primary mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Yes I Do Love You...
          </h2>
          <p className="text-muted-foreground mt-4">
            Kyu Na Kru??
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
            "Saare Reasons Btane Baitha Toh Ho Gya... Shyd Koi Reason H Hi Nhi"
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReasonsILoveYou;
