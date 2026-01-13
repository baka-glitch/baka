import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Sparkles, Cake } from 'lucide-react';

const HeroSection = () => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Create floating hearts
    const heartElements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 2
    }));
    setHearts(heartElements);

    // Show confetti animation
    const timer = setTimeout(() => setShowConfetti(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToGame = () => {
    document.getElementById('balloon-game')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[hsl(var(--pixel-yellow))] via-[hsl(var(--pixel-peach))] to-[hsl(var(--pixel-pink))]">
      {/* Floating Hearts Background */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute opacity-20"
          style={{
            left: `${heart.left}%`,
            animation: `float ${heart.duration}s ease-in-out infinite`,
            animationDelay: `${heart.delay}s`
          }}
        >
          <Heart className="w-8 h-8 fill-primary text-primary" />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        {/* Sparkles Icon */}
        <div className="flex justify-center mb-6 animate-bounce-soft">
          <Sparkles className="w-16 h-16 text-primary" />
        </div>

        {/* Main Title - Pixel Font */}
        <h1 className="font-['Press_Start_2P'] text-4xl sm:text-5xl lg:text-6xl mb-6 text-pixel-shadow leading-tight text-foreground">
          HAPPY<br />BIRTHDAY<br />PRASADEEE!
        </h1>

        {/* Birthday Cake Icon */}
        <div className="flex justify-center my-8 animate-wiggle">
          <Cake className="w-20 h-20 text-primary" />
        </div>

        {/* Subtitle */}
        <p className="font-['VT323'] text-2xl sm:text-3xl mb-8 text-foreground">
          Get ready for a pixel adventure full of love, laughs, and balloons!
        </p>

        {/* CTA Button */}
        <Button
          onClick={scrollToGame}
          className="btn-pixel bg-primary text-primary-foreground hover:bg-primary/90 text-base"
        >
          START THE FUN!
        </Button>

        {/* Pixel Hearts Row */}
        <div className="flex justify-center gap-4 mt-12">
          {[1, 2, 3, 4, 5].map((i) => (
            <Heart
              key={i}
              className="w-6 h-6 fill-primary text-primary animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-background">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,64 L48,58 L96,64 L144,58 L192,64 L240,58 L288,64 L336,58 L384,64 L432,58 L480,64 L528,58 L576,64 L624,58 L672,64 L720,58 L768,64 L816,58 L864,64 L912,58 L960,64 L1008,58 L1056,64 L1104,58 L1152,64 L1200,58 L1200,120 L0,120 Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
