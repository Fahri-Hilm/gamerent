'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Apa syarat untuk rental di GameRent ID?",
    answer: "Cukup jaminkan kartu identitas asli (KTP/SIM/Kartu Pelajar) selama bermain. Satu identitas bisa untuk satu grup/table."
  },
  {
    question: "Apakah bisa booking tempat sebelumnya?",
    answer: "Tentu bisa! Kami sangat menyarankan booking via WhatsApp terutama untuk VIP Room dan Weekend agar tidak kehabisan slot."
  },
  {
    question: "Buka jam berapa?",
    answer: "Kami buka setiap hari dari jam 10:00 pagi sampai 24:00 malam. Khusus malam minggu kami buka sampai jam 02:00 pagi."
  },
  {
    question: "Apakah boleh membawa makanan dari luar?",
    answer: "Untuk makanan ringan/snack diperbolehkan. Namun kami juga menyediakan berbagai menu makanan dan minuman dengan harga terjangkau di lokasi."
  },
  {
    question: "Game bisa request?",
    answer: "Bisa! Hubungi admin H-1 jika ada game spesifik yang ingin dimainkan dan belum ada di library kami. Kami akan usahakan install."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-black relative">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            FAQ
          </h2>
          <p className="text-gray-400">
            Pertanyaan yang sering ditanyakan oleh gamers.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/10 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-lg font-bold text-white">{faq.question}</span>
                {activeIndex === index ? (
                  <Minus className="text-primary" />
                ) : (
                  <Plus className="text-gray-400" />
                )}
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
