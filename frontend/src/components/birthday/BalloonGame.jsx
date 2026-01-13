import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

const BalloonGame = () => {
  const [balloons, setBalloons] = useState([]);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [highScore, setHighScore] = useState(0);

  const balloonColors = [
    'hsl(var(--pixel-pink))',
    'hsl(var(--pixel-coral))',
    'hsl(var(--pixel-peach))',
    'hsl(var(--pixel-yellow))',
    'hsl(var(--primary))',
  ];

  const encouragements = [
    "You're on fire! 🔥",
    "Boom! Great shot! 💥",
    "Awesome! Keep going! ⭐",
    "Yasss! Pop 'em all! 🎉",
    "Amazing! 🎯",
    "Killing it! 💪"
  ];

  useEffect(() => {
    let interval;
    if (gameActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameActive) {
      endGame();
    }
    return () => clearInterval(interval);
  }, [gameActive, timeLeft]);

  useEffect(() => {
    let interval;
    if (gameActive) {
      interval = setInterval(() => {
        createBalloon();
      }, 800);
    }
    return () => clearInterval(interval);
  }, [gameActive]);

  const createBalloon = () => {
    const newBalloon = {
      id: Date.now() + Math.random(),
      left: Math.random() * 85, // 0-85% to keep within bounds
      color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
      size: 60 + Math.random() * 40, // Random size between 60-100px
    };

    setBalloons((prev) => [...prev, newBalloon]);

    // Remove balloon after animation completes
    setTimeout(() => {
      setBalloons((prev) => prev.filter((b) => b.id !== newBalloon.id));
    }, 4000);
  };

  const popBalloon = (balloonId) => {
    setBalloons((prev) => prev.filter((b) => b.id !== balloonId));
    setScore((prev) => prev + 10);
    
    // Show random encouragement
    const encouragement = encouragements[Math.floor(Math.random() * encouragements.length)];
    toast.success(encouragement);
  };

  const startGame = () => {
    setGameActive(true);
    setScore(0);
    setTimeLeft(30);
    setBalloons([]);
    toast.info("Game Started! Pop the balloons! 🎈");
  };

  const endGame = () => {
    setGameActive(false);
    if (score > highScore) {
      setHighScore(score);
      toast.success(`New High Score: ${score}! 🏆`);
    } else {
      toast.info(`Game Over! Your score: ${score}`);
    }
  };

  return (
    <section id="balloon-game" className="py-20 px-4 bg-[hsl(var(--muted))]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-['Press_Start_2P'] text-3xl sm:text-4xl mb-6 text-pixel-shadow text-foreground">
            BALLOON POP GAME!
          </h2>
          <p className="font-['VT323'] text-2xl text-muted-foreground">
            Pop as many balloons as you can in 30 seconds! Click fast!
          </p>
        </div>

        {/* Game Stats */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Card className="pixel-border bg-card">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="font-['Press_Start_2P'] text-xs mb-2 text-muted-foreground">SCORE</p>
                <p className="font-['Press_Start_2P'] text-2xl text-primary">{score}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="pixel-border bg-card">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="font-['Press_Start_2P'] text-xs mb-2 text-muted-foreground">TIME</p>
                <p className="font-['Press_Start_2P'] text-2xl text-secondary">{timeLeft}s</p>
              </div>
            </CardContent>
          </Card>

          <Card className="pixel-border bg-card">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="font-['Press_Start_2P'] text-xs mb-2 text-muted-foreground">HIGH SCORE</p>
                <p className="font-['Press_Start_2P'] text-2xl text-accent flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  {highScore}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Game Area */}
        <Card className="pixel-border bg-gradient-to-b from-blue-100 to-blue-50 min-h-[400px] relative overflow-hidden">
          <CardContent className="p-0 relative h-[400px]">
            {!gameActive && (
              <div className="absolute inset-0 flex items-center justify-center z-20 bg-background/80">
                <div className="text-center">
                  <Button
                    onClick={startGame}
                    className="btn-pixel bg-primary text-primary-foreground hover:bg-primary/90 text-lg mb-4"
                  >
                    {score === 0 && highScore === 0 ? 'START GAME' : 'PLAY AGAIN'}
                  </Button>
                  {highScore > 0 && (
                    <p className="font-['VT323'] text-xl text-muted-foreground">
                      Beat your high score of {highScore}!
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Balloons */}
            {balloons.map((balloon) => (
              <div
                key={balloon.id}
                className="absolute cursor-pointer transition-transform hover:scale-110 animate-float"
                style={{
                  left: `${balloon.left}%`,
                  bottom: '-60px',
                  animation: `float 4s ease-out forwards`,
                  width: `${balloon.size}px`,
                  height: `${balloon.size * 1.2}px`,
                }}
                onClick={() => popBalloon(balloon.id)}
              >
                {/* Balloon SVG */}
                <svg viewBox="0 0 100 120" className="w-full h-full">
                  {/* Balloon body */}
                  <ellipse
                    cx="50"
                    cy="50"
                    rx="35"
                    ry="45"
                    fill={balloon.color}
                    stroke="hsl(var(--foreground))"
                    strokeWidth="2"
                  />
                  {/* Balloon shine */}
                  <ellipse
                    cx="40"
                    cy="35"
                    rx="12"
                    ry="15"
                    fill="white"
                    opacity="0.6"
                  />
                  {/* Balloon knot */}
                  <path
                    d="M 50 95 Q 50 100 45 105 Q 50 103 55 105 Q 50 100 50 95"
                    fill={balloon.color}
                    stroke="hsl(var(--foreground))"
                    strokeWidth="2"
                  />
                  {/* String */}
                  <line
                    x1="50"
                    y1="105"
                    x2="50"
                    y2="120"
                    stroke="hsl(var(--foreground))"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Instructions */}
        <div className="mt-8 text-center">
          <p className="font-['VT323'] text-xl text-muted-foreground">
            💡 Tip: Click the balloons before they float away!
          </p>
        </div>
      </div>
    </section>
  );
};

export default BalloonGame;
