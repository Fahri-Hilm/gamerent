'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import TiltCard from './ui/TiltCard';

const pricing = [
  {
    title: "Regular PS4",
    price: "Rp 10.000",
    unit: "/ jam",
    features: [
      "Console PS4 Slim/Pro",
      "Controller Original",
      "TV LED 43 Inch",
      "Full Game Library",
      "Ruangan AC"
    ],
    recommended: false
  },
  {
    title: "Premium PS5",
    price: "Rp 20.000",
    unit: "/ jam",
    features: [
      "Console PS5 Disc Edition",
      "DualSense Controller",
      "TV 4K HDR 55 Inch",
      "Game Terbaru (FIFA, COD, etc)",
      "Ruangan AC Dingin"
    ],
    recommended: true
  },
  {
    title: "VIP Room",
    price: "Rp 40.000",
    unit: "/ jam",
    features: [
      "Private Room (Max 4 Orang)",
      "PS5 + Nintendo Switch",
      "Smart TV 65 Inch + Netflix",
      "Sofa Bed Nyaman",
      "Free Snack & Drink"
    ],
    recommended: false
  }
];

export default function Pricing() {
  const handleBooking = (planTitle: string, price: string) => {
    const phoneNumber = "6283147803422";
    const message = `Halo Admin GameRent ID, saya ingin booking paket ${planTitle} seharga ${price}. Apakah slot tersedia?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="pricing" className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            PRICING LIST
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Harga terjangkau untuk pengalaman gaming terbaik.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricing.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <TiltCard className={`h-full relative p-8 rounded-2xl border ${plan.recommended ? 'border-primary bg-primary/5' : 'border-white/10 bg-card'} backdrop-blur-sm`}>
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg z-10">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2 text-white">{plan.title}</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 ml-2">{plan.unit}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-300">
                      <Check size={20} className="text-accent mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => handleBooking(plan.title, plan.price)}
                  className={`w-full py-3 rounded-full font-bold transition-all ${plan.recommended ? 'bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-primary/50' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                >
                  Pilih Paket
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
