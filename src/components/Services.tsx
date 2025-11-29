'use client';

import { motion } from 'framer-motion';
import { Gamepad, MonitorPlay, Tv, Armchair } from 'lucide-react';
import TiltCard from './ui/TiltCard';

const services = [
  {
    title: "PlayStation 5",
    description: "Nikmati grafis 4K dan loading super cepat dengan konsol next-gen terbaru.",
    icon: <Gamepad size={40} />,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20"
  },
  {
    title: "PlayStation 4",
    description: "Koleksi game lengkap dan nostalgia seru dengan harga terjangkau.",
    icon: <Gamepad size={40} />,
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20"
  },
  {
    title: "Nintendo Switch",
    description: "Main bareng teman lebih seru dengan game-game party yang asik.",
    icon: <MonitorPlay size={40} />,
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-red-500/20"
  },
  {
    title: "VIP Room & Netflix",
    description: "Ruangan privat nyaman dengan sofa empuk, AC, dan akses Netflix sepuasnya.",
    icon: <Armchair size={40} />,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            OUR SERVICES
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Pilih pengalaman hiburan terbaikmu di sini.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <TiltCard className={`h-full p-8 rounded-2xl border ${service.border} ${service.bg} backdrop-blur-sm transition-all hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]`}>
                <div className={`mb-6 ${service.color}`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
