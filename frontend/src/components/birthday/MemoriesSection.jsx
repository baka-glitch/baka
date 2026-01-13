import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

const MemoriesSection = () => {
  const [currentMemory, setCurrentMemory] = useState(0);

  const memories = [
    {
      title: "Our First Stupid Fight",
      description: "Remember when we fought about something so dumb we can't even remember what it was? Classic us! 😂",
      emoji: "🤦"
    },
    {
      title: "2AM Random Talks",
      description: "Those nights when we talk about literally nothing and everything at the same time. Pure chaos!",
      emoji: "🌙"
    },
    {
      title: "Making Weird Faces",
      description: "We compete on who can make the ugliest face. Spoiler: We both lose (and win)! 😜",
      emoji: "😝"
    },
    {
      title: "Food Fights (Sort Of)",
      description: "Not actual food fights, but arguing about what to eat for 2 hours then ordering the same thing we always do!",
      emoji: "🍕"
    },
    {
      title: "Our Weird Bed Stuff",
      description: "All those silly, weird, and wonderful things we do that are just... ours. No explanation needed! 😏",
      emoji: "🛏️"
    },
    {
      title: "Annoying Each Other",
      description: "Our favorite hobby! If we're not annoying each other, are we even dating?",
      emoji: "😤"
    },
    {
      title: "Inside Jokes Nobody Gets",
      description: "We crack up at things that make zero sense to anyone else. They just don't get our humor!",
      emoji: "🤣"
    },
    {
      title: "Missing You Already",
      description: "Even when you're just in the bathroom, I miss you. Yeah, we're THAT couple! 💕",
      emoji: "🥺"
    }
  ];

  const nextMemory = () => {
    setCurrentMemory((prev) => (prev + 1) % memories.length);
  };

  const prevMemory = () => {
    setCurrentMemory((prev) => (prev - 1 + memories.length) % memories.length);
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-['Press_Start_2P'] text-3xl sm:text-4xl mb-6 text-pixel-shadow text-foreground">
            OUR MEMORIES
          </h2>
          <p className="font-['VT323'] text-2xl text-muted-foreground">
            A collection of our stupid, beautiful, chaotic moments!
          </p>
        </div>

        {/* Memory Carousel */}
        <div className="relative">
          {/* Memory Card */}
          <Card className="pixel-border bg-gradient-to-br from-[hsl(var(--muted))] to-card min-h-[300px] flex items-center justify-center">
            <CardContent className="p-8 text-center">
              {/* Emoji */}
              <div className="text-8xl mb-6 animate-bounce-soft">
                {memories[currentMemory].emoji}
              </div>

              {/* Title */}
              <h3 className="font-['Press_Start_2P'] text-xl sm:text-2xl mb-6 text-foreground leading-relaxed">
                {memories[currentMemory].title}
              </h3>

              {/* Description */}
              <p className="font-['VT323'] text-2xl text-muted-foreground leading-relaxed max-w-xl mx-auto">
                {memories[currentMemory].description}
              </p>

              {/* Memory Counter */}
              <div className="mt-8 flex items-center justify-center gap-2">
                {memories.map((_, index) => (
                  <div
                    key={index}
                    className={`w-3 h-3 pixel-border-light transition-colors ${
                      index === currentMemory
                        ? 'bg-primary'
                        : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 gap-4">
            <Button
              onClick={prevMemory}
              className="btn-pixel bg-secondary text-secondary-foreground hover:bg-secondary/90 flex-1 sm:flex-none"
            >
              <ChevronLeft className="w-6 h-6 sm:mr-2" />
              <span className="hidden sm:inline">PREV</span>
            </Button>

            <div className="flex items-center justify-center px-4">
              <p className="font-['Press_Start_2P'] text-sm text-muted-foreground">
                {currentMemory + 1} / {memories.length}
              </p>
            </div>

            <Button
              onClick={nextMemory}
              className="btn-pixel bg-secondary text-secondary-foreground hover:bg-secondary/90 flex-1 sm:flex-none"
            >
              <span className="hidden sm:inline">NEXT</span>
              <ChevronRight className="w-6 h-6 sm:ml-2" />
            </Button>
          </div>
        </div>

        {/* Hearts Decoration */}
        <div className="flex justify-center gap-3 mt-12">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Heart
              key={i}
              className="w-5 h-5 fill-primary text-primary"
              style={{
                animation: `bounce-soft 2s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoriesSection;
