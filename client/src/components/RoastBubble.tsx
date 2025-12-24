import { motion } from "framer-motion";

interface RoastBubbleProps {
  text: string;
  isVisible: boolean;
  onComplete?: () => void;
}

export function RoastBubble({ text, isVisible, onComplete }: RoastBubbleProps) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, y: 20, rotate: -10 }}
      animate={{ scale: 1, opacity: 1, y: 0, rotate: 0 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      onAnimationComplete={() => {
        // Auto hide after a few seconds if handled by parent state, 
        // but typically parents handle the timing.
      }}
      className="absolute top-0 right-0 z-50 transform -translate-y-full translate-x-1/4"
    >
      <div className="relative bg-white border-4 border-black px-6 py-4 rounded-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-[200px]">
        <p className="font-display text-lg leading-tight text-center text-black">
          {text}
        </p>
        
        {/* Tail */}
        <div className="absolute -bottom-4 left-8 w-0 h-0 
          border-l-[10px] border-l-transparent
          border-t-[15px] border-t-black
          border-r-[10px] border-r-transparent" 
        />
        <div className="absolute -bottom-[10px] left-9 w-0 h-0 
          border-l-[6px] border-l-transparent
          border-t-[10px] border-t-white
          border-r-[6px] border-r-transparent" 
        />
      </div>
    </motion.div>
  );
}
