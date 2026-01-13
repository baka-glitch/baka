import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Flame, Laugh, MessageCircle } from 'lucide-react';

const AboutUsSection = () => {
  const quirks = [
    {
      icon: <Flame className="w-12 h-12" />,
      title: "Fight Like Idiots",
      description: "We argue about the dumbest things ever. Like seriously, who fights about which pixel is cuter?",
      color: "bg-[hsl(var(--pixel-coral))]"
    },
    {
      icon: <Heart className="w-12 h-12 fill-current" />,
      title: "Can't Live Without",
      description: "But let's be real... 5 minutes apart and we're already missing each other like crazy!",
      color: "bg-primary"
    },
    {
      icon: <Laugh className="w-12 h-12" />,
      title: "Stupid Jokes",
      description: "Our jokes make zero sense to anyone else but we laugh until our stomachs hurt. We're weirdos!",
      color: "bg-[hsl(var(--pixel-yellow))]"
    },
    {
      icon: <MessageCircle className="w-12 h-12" />,
      title: "Teasing Game Strong",
      description: "We roast each other 24/7. If we're not teasing, something's definitely wrong!",
      color: "bg-secondary"
    }
  ];

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="font-['Press_Start_2P'] text-3xl sm:text-4xl mb-6 text-pixel-shadow text-foreground">
            US = CHAOS + LOVE
          </h2>
          <p className="font-['VT323'] text-2xl text-muted-foreground max-w-2xl mx-auto">
            We're that couple that makes absolutely no sense but somehow makes perfect sense at the same time.
          </p>
        </div>

        {/* Quirks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {quirks.map((quirk, index) => (
            <Card
              key={index}
              className="pixel-border bg-card hover:scale-105 transition-transform duration-300 cursor-pointer overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                {/* Icon Container */}
                <div className={`inline-flex p-4 ${quirk.color} text-primary-foreground mb-4 pixel-border-light`}>
                  {quirk.icon}
                </div>
                
                {/* Title */}
                <h3 className="font-['Press_Start_2P'] text-lg mb-4 text-foreground leading-relaxed">
                  {quirk.title}
                </h3>
                
                {/* Description */}
                <p className="font-['VT323'] text-xl text-muted-foreground leading-relaxed">
                  {quirk.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-[hsl(var(--muted))] px-8 py-6 pixel-border">
            <p className="font-['VT323'] text-2xl text-foreground">
              💕 Including all the weird shit we do in bed that nobody needs to know about 😏 💕
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
