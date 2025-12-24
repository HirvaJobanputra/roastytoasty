import { useState, useEffect, useRef } from "react";
import { useFoods } from "@/hooks/use-foods";
import { GamePlate } from "@/components/GamePlate";
import { RoastBubble } from "@/components/RoastBubble";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import confetti from "canvas-confetti";
import { ArrowLeft, Send, RotateCcw, PartyPopper } from "lucide-react";
import type { Food } from "@shared/schema";

export default function Game() {
  const { data: foods, isLoading, error } = useFoods();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [isRevealed, setIsRevealed] = useState(false);
  const [roastMessage, setRoastMessage] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentFood: Food | undefined = foods?.[currentIndex];

  useEffect(() => {
    // Reset state when food changes
    setIsRevealed(false);
    setGuess("");
    setRoastMessage(null);
    if (inputRef.current) inputRef.current.focus();
  }, [currentIndex]);

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentFood || !guess.trim()) return;

    const normalizedGuess = guess.trim().toLowerCase();
    const normalizedAnswer = currentFood.name.toLowerCase();

    if (normalizedGuess === normalizedAnswer) {
      handleWin();
    } else {
      handleFail();
    }
  };

  const handleWin = () => {
    setIsRevealed(true);
    setRoastMessage(null);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF4500', '#FFD700', '#32CD32']
    });
  };

  const handleFail = () => {
    setIsShaking(true);
    setRoastMessage(currentFood?.roast || "Wrong guess, try again!");
    setGuess(""); // Clear input to encourage trying again
    
    // Trigger vibration on mobile if supported
    if (navigator.vibrate) navigator.vibrate(200);

    setTimeout(() => setIsShaking(false), 500);
    setTimeout(() => setRoastMessage(null), 3000);
  };

  const nextFood = () => {
    if (foods && currentIndex < foods.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Loop back to start or show end screen? Let's loop for now
      setCurrentIndex(0);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <div className="text-4xl animate-bounce">🍳</div>
      </div>
    );
  }

  if (error || !foods || foods.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-amber-50 p-6 text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Kitchen's Closed!</h2>
        <p className="text-stone-600 mb-6">Could not load the menu. Please check the backend connection.</p>
        <Link href="/">
          <a className="bg-primary text-white px-6 py-3 rounded-xl font-display hover:bg-primary/90">Back Home</a>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-amber-50 pattern-grid flex flex-col md:flex-row overflow-hidden">
      
      {/* Header / Nav (Mobile only mostly) */}
      <div className="md:hidden p-4 flex justify-between items-center bg-white/50 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-20">
        <Link href="/">
          <a className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 border border-gray-200">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </a>
        </Link>
        <div className="font-display text-xl text-primary">Level {currentIndex + 1}</div>
        <div className="w-9" /> {/* Spacer */}
      </div>

      {/* Left Panel: Interactions */}
      <div className="flex-1 p-6 md:p-12 flex flex-col justify-center relative z-10 order-2 md:order-1">
        
        {/* Desktop Back Button */}
        <Link href="/">
          <a className="hidden md:inline-flex items-center gap-2 text-stone-500 hover:text-primary mb-12 font-bold transition-colors absolute top-8 left-8">
            <ArrowLeft className="w-5 h-5" />
            Quit Game
          </a>
        </Link>

        <div className="max-w-xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {!isRevealed ? (
              <motion.div
                key="guessing"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                {/* Clue Card */}
                <div className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-secondary relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <span className="text-6xl">🤔</span>
                  </div>
                  <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-2">The Clue</h3>
                  <p className="text-3xl md:text-4xl font-display text-stone-800 leading-tight">
                    "{currentFood?.clue}"
                  </p>
                </div>

                {/* Input Area */}
                <form onSubmit={handleGuess} className="relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    placeholder="Type dish name..."
                    className="w-full bg-white border-4 border-stone-200 rounded-2xl px-6 py-5 text-2xl font-bold text-stone-700 placeholder:text-stone-300 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-sm"
                    autoComplete="off"
                  />
                  <button
                    type="submit"
                    disabled={!guess}
                    className="absolute right-3 top-3 bottom-3 aspect-square bg-primary disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md hover:shadow-lg"
                  >
                    <Send className="w-6 h-6 ml-0.5" />
                  </button>
                </form>

                <div className="text-center text-sm text-stone-400 font-medium">
                  Hint: It's definitely edible (usually).
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="revealed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-accent/10 p-8 rounded-[2rem] border-2 border-accent/20 text-center space-y-6"
              >
                <div className="inline-block bg-white p-4 rounded-full shadow-md mb-2">
                  <PartyPopper className="w-12 h-12 text-accent animate-bounce" />
                </div>
                
                <div>
                  <h2 className="text-5xl font-display text-accent mb-2">{currentFood?.name}</h2>
                  <div className="h-1 w-20 bg-accent/30 mx-auto rounded-full" />
                </div>

                <p className="text-xl text-stone-700 font-medium leading-relaxed">
                  {currentFood?.revealText}
                </p>

                <button
                  onClick={nextFood}
                  className="w-full bg-accent text-white text-xl py-4 px-8 rounded-2xl shadow-[0px_4px_0px_0px_rgba(20,83,45,1)] hover:shadow-[0px_6px_0px_0px_rgba(20,83,45,1)] hover:-translate-y-1 active:shadow-none active:translate-y-1 transition-all font-display border-2 border-accent-foreground/10 flex items-center justify-center gap-2"
                >
                  Next Dish <RotateCcw className="w-5 h-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Panel: The Plate */}
      <div className="flex-1 bg-white md:bg-transparent relative flex items-center justify-center p-8 order-1 md:order-2 border-b-2 md:border-b-0 md:border-l-2 border-orange-100">
        <div className="relative w-full max-w-md">
          {/* Roast Bubble Popup */}
          <AnimatePresence>
            {roastMessage && (
              <RoastBubble 
                text={roastMessage} 
                isVisible={!!roastMessage} 
              />
            )}
          </AnimatePresence>
          
          <GamePlate 
            foodImage={currentFood?.imageUrl}
            isRevealed={isRevealed}
            isShaking={isShaking}
          />
        </div>
      </div>

    </div>
  );
}
