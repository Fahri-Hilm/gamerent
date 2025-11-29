'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Pro Gamer",
    content: "Tempat rental PS terbaik yang pernah gue coba! PS5-nya lancar jaya, stik-nya enak, dan tempatnya cozy banget buat mabar.",
    rating: 5
  },
  {
    name: "Siti Aminah",
    role: "Casual Player",
    content: "VIP Room-nya nyaman banget buat nonton Netflix bareng temen-temen. AC dingin, sofa empuk, snack-nya juga murah.",
    rating: 5
  },
  {
    name: "Reza Rahardian",
    role: "FIFA Addict",
    content: "Turnamen FIFA mingguannya seru abis! Komunitasnya asik, adminnya ramah. Recommended banget buat yang cari lawan tanding.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            WHAT THEY SAY
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Kata mereka yang sudah merasakan pengalaman gaming di GameRent ID.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm relative group hover:bg-white/10 transition-colors"
            >
              <Quote className="absolute top-8 right-8 text-white/10 group-hover:text-primary/20 transition-colors" size={40} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < item.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-600"} 
                  />
                ))}
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                "{item.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="text-white font-bold">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
