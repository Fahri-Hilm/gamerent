'use client';

import { motion } from 'framer-motion';
import { Users, Gamepad2, Trophy, Clock } from 'lucide-react';

const stats = [
  {
    icon: <Users size={32} />,
    value: "1000+",
    label: "Happy Gamers",
    color: "text-primary"
  },
  {
    icon: <Gamepad2 size={32} />,
    value: "50+",
    label: "Consoles Ready",
    color: "text-secondary"
  },
  {
    icon: <Trophy size={32} />,
    value: "100+",
    label: "Tournaments Held",
    color: "text-accent"
  },
  {
    icon: <Clock size={32} />,
    value: "24/7",
    label: "Support",
    color: "text-purple-500"
  }
];

export default function StatsSection() {
  return (
    <section id="stats" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring" }}
              className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              <div className={`inline-flex p-4 rounded-full bg-white/5 mb-4 ${stat.color}`}>
                {stat.icon}
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</h3>
              <p className="text-gray-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
