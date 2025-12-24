import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChefHat, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-hidden relative flex flex-col items-center justify-center p-4 bg-amber-50 pattern-grid">
      
      {/* Decorative Floating Emojis */}
      <motion.div 
        className="absolute top-10 left-10 text-6xl opacity-20 pointer-events-none"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        🥘
      </motion.div>
      <motion.div 
        className="absolute bottom-20 right-10 text-6xl opacity-20 pointer-events-none"
        animate={{ y: [0, -30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      >
        🌶️
      </motion.div>
      <motion.div 
        className="absolute top-1/4 right-1/4 text-4xl opacity-10 pointer-events-none"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        🥥
      </motion.div>

      {/* Main Content Card */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.8 }}
        className="relative z-10 bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border-4 border-orange-100 max-w-2xl w-full text-center"
      >
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-primary text-white p-6 rounded-full shadow-lg border-4 border-white">
          <ChefHat size={48} className="animate-bounce" />
        </div>

        <motion.h1 
          className="mt-8 text-6xl md:text-8xl text-primary text-shadow-ketchup mb-6 transform -rotate-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Roasty<br/>Toasty
        </motion.h1>

        <p className="text-xl md:text-2xl text-stone-600 mb-8 font-bold leading-relaxed">
          The spiciest food guessing game! <br/>
          Identify the dish before it roasts YOU.
        </p>

        <div className="space-y-4">
          <Link href="/game" className="block w-full">
            <motion.button
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-secondary hover:bg-yellow-400 text-black text-2xl py-4 px-8 rounded-2xl shadow-[0px_6px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[0px_8px_0px_0px_rgba(0,0,0,0.2)] active:shadow-none active:translate-y-2 transition-all font-display border-2 border-black flex items-center justify-center gap-3 group"
            >
              Start Guessing!
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>
          
          <div className="flex justify-center gap-4 text-sm text-stone-400 font-sans mt-8">
            <span>🌶️ Spicy Clues</span>
            <span>•</span>
            <span>😂 Brutal Roasts</span>
            <span>•</span>
            <span>🍛 Tasty Facts</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
