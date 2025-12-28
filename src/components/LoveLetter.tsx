import { Heart, Sparkles } from "lucide-react";

const LoveLetter = () => {
  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <Sparkles className="w-8 h-8 text-primary mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            A Letter From Me😝💖
          </h2>
        </div>

        <div className="bg-accent/50 rounded-lg p-8 md:p-12 shadow-lg border border-primary/20 relative">
          {/* Decorative corners */}
          <Heart className="absolute top-4 left-4 w-6 h-6 text-primary/40" />
          <Heart className="absolute top-4 right-4 w-6 h-6 text-primary/40" />
          <Heart className="absolute bottom-4 left-4 w-6 h-6 text-primary/40" />
          <Heart className="absolute bottom-4 right-4 w-6 h-6 text-primary/40" />

          <div className="font-serif text-foreground space-y-6 text-lg leading-relaxed">
            <p className="text-primary font-medium">My PRiJi,</p>
            
            <p>
              i know how much you are strong how your last year was not that beautiful as
              you said and i appreciate you very much how you handles everything and everyone
              that's what makes you really You. And this what shows your inner strength
              Really appreciatable
            </p>
            
            <p>
             And I hope ki This Year Aapko hn tujhe saari khushiyan mile you get whatever
             you deserved to get no no even more than you deserved i pray with my true self
             aapka ye year sirf aur sirf romanchak mstikhor bne. I pray for your everything
             because you deserved it.
            </p>
            
            <p>
              Priji is not only a phrase which says you are beautiful it also says ki how you are
              really, just an angel whom ever i had dreamt of. Kabhi kabhi toh khud wishvaas nhi
              hota itni acchi ldki mil khase gyi😭😭. A girl who is perfect in my eyes😊🎀
            </p>
            
            <p>
              I cherish every moment we spend together – from the deep conversations that 
              last for hours to the comfortable silences where just being near you is enough. 
              You understand me in ways no one else ever has, and you accept me completely, 
              with all my flaws and imperfections. Schmein google se  nhi churaya ye para
              wishwaas kro😭😭
            </p>
            
            <p>
              I Chose You In This Damn 8 billion people of the world of course there is a reason
              which even i don't know. enjoy this year aur hn merese peecha chhudane ka sochna bhi
              mt kyunki itni assaani se peecha nhi chhutega😝😝
            </p>
            
            <p className="text-right mt-8">
              <span className="text-primary font-medium">Aapka Hi Hoon Aur Rhunga😊,</span>
              <br />
              <span className="text-primary">From My Heart💖</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetter;
