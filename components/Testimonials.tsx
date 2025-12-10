'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: 'Jennifer Martinez',
    role: 'Patient',
    content: 'The level of care and professionalism at Premium Diagnostics is unmatched. They explained everything clearly and made me feel comfortable throughout the entire process. The same-day results were incredibly helpful.',
    rating: 5,
    date: 'November 2024',
  },
  {
    name: 'Robert Chen',
    role: 'Patient',
    content: 'Outstanding facility with state-of-the-art equipment. Dr. Mitchell and her team were thorough, compassionate, and their diagnostic accuracy gave me peace of mind. Highly recommend!',
    rating: 5,
    date: 'October 2024',
  },
  {
    name: 'Amanda Williams',
    role: 'Patient',
    content: 'From booking to results, everything was seamless. The staff went above and beyond to accommodate my schedule. The quality of care here is truly world-class.',
    rating: 5,
    date: 'November 2024',
  },
  {
    name: 'David Thompson',
    role: 'Patient',
    content: 'As a physician myself, I trust Premium Diagnostics for all my diagnostic needs. Their commitment to excellence and patient care is evident in every interaction.',
    rating: 5,
    date: 'September 2024',
  },
  {
    name: 'Sarah Johnson',
    role: 'Patient',
    content: 'The best diagnostic center I\'ve ever been to. Clean, modern facility with the latest technology. The team is knowledgeable, friendly, and truly cares about patients.',
    rating: 5,
    date: 'October 2024',
  },
  {
    name: 'Michael Brown',
    role: 'Patient',
    content: 'Exceptional service from start to finish. The comprehensive report I received was detailed yet easy to understand. Thank you for your expertise and care!',
    rating: 5,
    date: 'November 2024',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="text-[#0f4c81]">Patients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from real people who trust us with their health
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-[#d4af37]/20" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#d4af37] text-[#d4af37]" />
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed mb-6 relative z-10">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                  <div className="text-sm text-gray-400">{testimonial.date}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 bg-gradient-to-r from-[#0f4c81] to-[#1a5f9e] rounded-2xl p-8 text-center text-white"
          >
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-[#d4af37] text-[#d4af37]" />
                ))}
              </div>
              <div className="text-4xl font-bold mb-2">4.9/5.0</div>
              <p className="text-white/80 text-lg">
                Average rating from 5,000+ verified patient reviews
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
