import { motion, AnimatePresence } from "framer-motion";
import { Utensils } from "lucide-react";

interface GamePlateProps {
  foodImage?: string | null;
  isRevealed: boolean;
  isShaking: boolean;
}

export function GamePlate({ foodImage, isRevealed, isShaking }: GamePlateProps) {
  return (
    <div className="relative aspect-square w-full max-w-md mx-auto">
      {/* Decorative Table Mat */}
      <div className="absolute inset-4 bg-red-100 rounded-full border-4 border-dashed border-red-300 opacity-50 transform rotate-12" />

      {/* The Plate */}
      <motion.div
        className="relative w-full h-full bg-white rounded-full shadow-xl border-8 border-gray-100 flex items-center justify-center overflow-hidden"
        animate={isShaking ? { x: [-5, 5, -5, 5, 0], rotate: [-1, 1, -1, 1, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {/* Inner rim reflection */}
        <div className="absolute inset-4 rounded-full border border-gray-100 opacity-50" />
        
        {/* Shine */}
        <div className="absolute top-10 left-10 w-1/4 h-1/4 bg-white rounded-full opacity-60 blur-xl z-10" />

        <AnimatePresence mode="wait">
          {isRevealed ? (
            <motion.div
              key="revealed"
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-3/4 h-3/4 flex items-center justify-center"
            >
              {foodImage ? (
                <img 
                  src={foodImage} 
                  alt="Revealed Food" 
                  className="w-full h-full object-contain drop-shadow-lg"
                />
              ) : (
                <div className="bg-orange-100 rounded-full p-8">
                  <span className="text-8xl">🥘</span>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full flex flex-col items-center justify-center bg-amber-50"
            >
              {/* Silver Cloche / Lid Cover */}
              <div className="bg-gradient-to-br from-gray-200 to-gray-400 w-3/4 h-3/4 rounded-t-full rounded-b-lg shadow-inner flex items-end justify-center pb-8 relative border-b-8 border-gray-300">
                <div className="absolute -top-4 w-8 h-8 rounded-full bg-gray-300 shadow-sm" />
                <Utensils className="w-16 h-16 text-gray-400 opacity-50 mb-4" />
                <div className="absolute inset-0 bg-white opacity-20 rounded-t-full skew-x-12 -translate-x-4" />
                
                {/* Question Mark */}
                <motion.div 
                  className="absolute top-1/3 text-6xl font-display text-gray-500 opacity-40 select-none"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  ?
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
