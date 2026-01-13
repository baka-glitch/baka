import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Cake, PartyPopper, Gift, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const FinalWishes = () => {
  const [confetti, setConfetti] = useState([]);
  const [clicked, setClicked] = useState(false);

  const createConfetti = () => {
    const newConfetti = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 2,
      color: ['hsl(var(--pixel-pink))', 'hsl(var(--pixel-coral))', 'hsl(var(--pixel-peach))', 'hsl(var(--pixel-yellow))'][Math.floor(Math.random() * 4)]
    }));
    setConfetti(newConfetti);

    setTimeout(() => setConfetti([]), 4000);
  };

  const handleCelebrate = () => {
    setClicked(true);
    createConfetti();
    toast.success("Happy Birthday Prasadeee! 🎉🎂🎈");
    
    setTimeout(() => setClicked(false), 3000);
  };

  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-[hsl(var(--pixel-pink))] via-[hsl(var(--pixel-peach))] to-[hsl(var(--pixel-yellow))] overflow-hidden">
      {/* Confetti */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-2 h-2"
          style={{
            left: `${piece.left}%`,
            top: '-10px',
            backgroundColor: piece.color,
            animation: `float ${piece.duration}s ease-out forwards`,
            animationDelay: `${piece.delay}s`
          }}
        />
      ))}

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Icons */}
        <div className="flex justify-center gap-6 mb-8">
          <Cake className="w-12 h-12 text-foreground animate-bounce-soft" />
          <PartyPopper className="w-12 h-12 text-foreground animate-bounce-soft" style={{ animationDelay: '0.2s' }} />
          <Gift className="w-12 h-12 text-foreground animate-bounce-soft" style={{ animationDelay: '0.4s' }} />
        </div>

        {/* Main Message */}
        <h2 className="font-['Press_Start_2P'] text-3xl sm:text-4xl lg:text-5xl mb-8 text-pixel-shadow text-foreground leading-tight">
          HAPPY BIRTHDAY<br />PRASADEEE!
        </h2>

        <div className="bg-background/80 px-8 py-12 pixel-border mb-12 max-w-2xl mx-auto">
          <p className="font-['VT323'] text-2xl sm:text-3xl text-foreground leading-relaxed mb-6">
            May this year bring you all the joy, all the laughs, and all the stupid moments we can handle together!
          </p>
          
          <p className="font-['VT323'] text-xl sm:text-2xl text-muted-foreground leading-relaxed">
            Here's to more fights, more jokes, more weirdness, and most importantly... more us! 💕
          </p>
        </div>

        {/* Celebrate Button */}
        <Button
          onClick={handleCelebrate}
          className="btn-pixel bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-12 py-6 mb-8"
        >
          {clicked ? 'CELEBRATING! 🎉' : 'CLICK TO CELEBRATE! 🎈'}
        </Button>

        {/* Hearts Animation */}
        <div className="flex justify-center gap-4 mt-12">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <Heart
              key={i}
              className="w-8 h-8 fill-primary text-primary"
              style={{
                animation: `bounce-soft 2s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>

        {/* Final Message */}
        <div className="mt-16">
          <p className="font-['Press_Start_2P'] text-sm text-foreground opacity-70">
            Made with 💕 by your favorite idiot
          </p>
        </div>
      </div>

      {/* Bottom Decoration */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-around opacity-20">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <Sparkles
            key={i}
            className="w-12 h-12 text-foreground"
            style={{
              animation: `pulse 3s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default FinalWishes;
