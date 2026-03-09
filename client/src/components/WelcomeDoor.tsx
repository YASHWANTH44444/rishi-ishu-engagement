import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WelcomeDoor() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // Automatically open after 1 second
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1000);

    // Remove from DOM after animation completes (3.5s)
    const removeTimer = setTimeout(() => {
      setIsRemoved(true);
    }, 4500);

    return () => {
      clearTimeout(timer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (isRemoved) return null;

  return (
    <div className={`fixed inset-0 z-50 flex ${isOpen ? 'animate-door-container' : ''} bg-[#FAF9F6]`}>
      {/* Left Door */}
      <div 
        className={`w-1/2 h-full bg-[#FAF9F6] border-r border-[#D4AF37]/30 flex flex-col justify-center items-end pr-4 sm:pr-10 relative overflow-hidden door-left ${isOpen ? 'animate-door-left' : ''}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37] to-transparent"></div>
        <h2 className="font-script text-4xl sm:text-6xl lg:text-8xl text-[#D4AF37] text-shadow-glow relative z-10">
          Rishi
        </h2>
        <div className="w-16 h-[1px] bg-[#D4AF37] mt-4 relative z-10"></div>
      </div>

      {/* Right Door */}
      <div 
        className={`w-1/2 h-full bg-[#FAF9F6] border-l border-[#D4AF37]/30 flex flex-col justify-center items-start pl-4 sm:pl-10 relative overflow-hidden door-right ${isOpen ? 'animate-door-right' : ''}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37] to-transparent"></div>
        <h2 className="font-script text-4xl sm:text-6xl lg:text-8xl text-[#D4AF37] text-shadow-glow relative z-10">
          Timple
        </h2>
        <div className="w-16 h-[1px] bg-[#D4AF37] mt-4 relative z-10"></div>
      </div>

      {/* Center Lock / Emblem */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 2}}
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
          >
            <h4>Touch the screen</h4>
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-2 border-[#D4AF37] bg-[#FAF9F6] flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              <span className="font-script text-3xl sm:text-5xl text-[#D4AF37]">R&T</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
