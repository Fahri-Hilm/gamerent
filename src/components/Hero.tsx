'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Tv, Zap } from 'lucide-react';

export default function Hero() {
  const handleBooking = () => {
    const phoneNumber = "6283147803422";
    const message = "Halo Admin GameRent ID, saya ingin booking rental PS. Bisa info slot tersedia?";
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background text-foreground pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium text-accent">
            🎮 The Ultimate Gaming Space
          </div>
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent tracking-tight relative"
            animate={{ 
              textShadow: [
                "0 0 0px rgba(139,92,246,0)",
                "2px 2px 0px rgba(6,182,212,0.5)",
                "-2px -2px 0px rgba(16,185,129,0.5)",
                "0 0 0px rgba(139,92,246,0)"
              ],
              x: [0, -2, 2, -1, 1, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              repeatDelay: 5,
              duration: 0.5 
            }}
          >
            LEVEL UP YOUR <br /> GAMING EXPERIENCE
          </motion.h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Rental PS4, PS5, Nintendo Switch & VIP Room Netflix. 
            Mainkan game favoritmu dengan kualitas terbaik dan harga terjangkau.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button 
            onClick={handleBooking}
            className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(139,92,246,0.3)]"
          >
            Booking Sekarang
          </button>
          <a 
            href="#pricing"
            className="px-8 py-4 border border-white/10 hover:bg-white/5 text-white rounded-full font-bold text-lg transition-all backdrop-blur-sm inline-block"
          >
            Lihat Daftar Harga
          </a>
        </motion.div>

        {/* Floating Icons */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute top-20 left-10 md:left-20 text-secondary/30 hidden md:block"
        >
          <Gamepad2 size={80} />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 right-10 md:right-20 text-accent/30 hidden md:block"
        >
          <Tv size={80} />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 text-primary/30 hidden md:block"
        >
          <Zap size={40} />
        </motion.div>
      </div>
    </section>
  );
}
