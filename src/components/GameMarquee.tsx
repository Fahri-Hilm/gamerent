'use client';

import { motion } from 'framer-motion';

const games = [
  "FIFA 24", "God of War Ragnarok", "GTA V", "Tekken 8", "Spider-Man 2", 
  "Elden Ring", "Call of Duty MW3", "Mario Kart 8", "Zelda TOTK", 
  "Resident Evil 4", "Cyberpunk 2077", "Gran Turismo 7"
];

export default function GameMarquee() {
  return (
    <div className="py-8 bg-black border-y border-white/10 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
      
      <motion.div 
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{ 
          repeat: Infinity, 
          ease: "linear", 
          duration: 20 
        }}
      >
        {[...games, ...games, ...games].map((game, index) => (
          <div 
            key={index} 
            className="mx-8 text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-white/20 hover:bg-white/40 transition-colors uppercase tracking-tighter"
          >
            {game} <span className="text-primary ml-4">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
