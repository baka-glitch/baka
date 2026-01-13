import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Sparkles } from 'lucide-react';

const LoveLetterSection = () => {
  return (
    <section className="py-20 px-4 bg-[hsl(var(--muted))]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Heart className="w-12 h-12 fill-primary text-primary animate-pulse-glow" />
          </div>
          <h2 className="font-['Press_Start_2P'] text-3xl sm:text-4xl mb-6 text-pixel-shadow text-foreground">
            A LOVE LETTER
          </h2>
          <p className="font-['VT323'] text-2xl text-muted-foreground">
            From my chaotic heart to yours 💕
          </p>
        </div>

        {/* Letter Card */}
        <Card className="pixel-border bg-card relative overflow-hidden">
          {/* Decorative Corner Hearts */}
          <div className="absolute top-4 left-4">
            <Heart className="w-6 h-6 fill-primary text-primary opacity-30" />
          </div>
          <div className="absolute top-4 right-4">
            <Heart className="w-6 h-6 fill-secondary text-secondary opacity-30" />
          </div>
          <div className="absolute bottom-4 left-4">
            <Heart className="w-6 h-6 fill-accent text-accent opacity-30" />
          </div>
          <div className="absolute bottom-4 right-4">
            <Heart className="w-6 h-6 fill-primary text-primary opacity-30" />
          </div>

          <CardContent className="p-8 sm:p-12">
            {/* Letter Content */}
            <div className="space-y-6 font-['VT323'] text-xl sm:text-2xl text-foreground leading-relaxed">
              <p className="text-center mb-8">
                <span className="font-['Press_Start_2P'] text-base">Dear Prasadeee,</span>
              </p>

              <p>
                Happy Birthday to the most annoying, amazing, stupid, and wonderful person I know! 🎉
              </p>

              <p>
                We fight like idiots. Like seriously, we argue about the DUMBEST things. But you know what? 
                I wouldn't change it for anything. Every stupid fight just reminds me how much I care about your silly opinions!
              </p>

              <p>
                We tease each other non-stop. You make fun of me, I roast you back. It's our love language, and honestly, 
                if we're not annoying each other, something's definitely wrong!
              </p>

              <p>
                All those weird things we do together - the inside jokes nobody else gets, the random 2AM conversations, 
                the silly faces, the weird bed stuff (😏) - it's ALL my favorite. Every. Single. Bit.
              </p>

              <p>
                Here's the truth bomb: I can't live without you. Even when you're driving me crazy (which is like... always), 
                I still want you around. You're my person, my chaos coordinator, my partner in all things stupid.
              </p>

              <p>
                So here's to another year of being ridiculous together, fighting about nothing, laughing at everything, 
                and loving each other through all the weirdness!
              </p>

              <p className="text-center mt-8">
                <span className="font-['Press_Start_2P'] text-base">Forever your stupid,</span><br />
                <span className="font-['Press_Start_2P'] text-base text-primary">Your favorite idiot 💕</span>
              </p>
            </div>

            {/* Decorative Hearts Row */}
            <div className="flex justify-center gap-3 mt-12">
              {[1, 2, 3, 4, 5].map((i) => (
                <Sparkles
                  key={i}
                  className="w-6 h-6 text-accent"
                  style={{
                    animation: `pulse 2s ease-in-out infinite`,
                    animationDelay: `${i * 0.2}s`
                  }}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default LoveLetterSection;
