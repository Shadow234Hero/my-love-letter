import { Heart, Sparkles } from "lucide-react";

const LoveLetter = () => {
  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <Sparkles className="w-8 h-8 text-primary mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            A Letter From My Heart
          </h2>
        </div>

        <div className="bg-accent/50 rounded-lg p-8 md:p-12 shadow-lg border border-primary/20 relative">
          {/* Decorative corners */}
          <Heart className="absolute top-4 left-4 w-6 h-6 text-primary/40" />
          <Heart className="absolute top-4 right-4 w-6 h-6 text-primary/40" />
          <Heart className="absolute bottom-4 left-4 w-6 h-6 text-primary/40" />
          <Heart className="absolute bottom-4 right-4 w-6 h-6 text-primary/40" />

          <div className="font-serif text-foreground space-y-6 text-lg leading-relaxed">
            <p className="text-primary font-medium">My Dearest,</p>
            
            <p>
              I find myself lost for words when I try to express how much you mean to me. 
              Every day with you feels like a blessing, and I never knew love could feel 
              this beautiful until you came into my life.
            </p>
            
            <p>
              Your smile lights up my entire world. When you laugh, my heart skips a beat, 
              and when you look at me with those beautiful eyes, I feel like the luckiest 
              person alive. You are not just my girlfriend; you are my best friend, my 
              confidant, and my greatest adventure.
            </p>
            
            <p>
              I cherish every moment we spend together – from the deep conversations that 
              last for hours to the comfortable silences where just being near you is enough. 
              You understand me in ways no one else ever has, and you accept me completely, 
              with all my flaws and imperfections.
            </p>
            
            <p>
              You make me want to be a better person every single day. Your kindness, 
              your strength, and your beautiful soul inspire me constantly. I am so 
              grateful that our paths crossed, and I cannot imagine my life without you in it.
            </p>
            
            <p>
              I promise to love you, support you, and stand by your side through everything. 
              You are my today and all of my tomorrows. Thank you for choosing me, for 
              loving me, and for being the most amazing person I have ever known.
            </p>
            
            <p className="text-right mt-8">
              <span className="text-primary font-medium">Forever Yours,</span>
              <br />
              <span className="text-primary">With All My Love ❤️</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetter;
