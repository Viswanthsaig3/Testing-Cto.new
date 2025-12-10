'use client';

import { motion } from 'framer-motion';
import { Calendar, ClipboardCheck, Microscope, FileCheck } from 'lucide-react';

const steps = [
  {
    icon: Calendar,
    title: 'Book Your Appointment',
    description: 'Schedule online or call us. Choose a time that works best for you with flexible scheduling options.',
  },
  {
    icon: ClipboardCheck,
    title: 'Consultation & Preparation',
    description: 'Meet with our care coordinator who will explain the procedure and answer all your questions.',
  },
  {
    icon: Microscope,
    title: 'Advanced Diagnostics',
    description: 'Experience comfortable, efficient testing with our state-of-the-art equipment and expert technicians.',
  },
  {
    icon: FileCheck,
    title: 'Results & Next Steps',
    description: 'Receive detailed reports with clear explanations and personalized recommendations from our physicians.',
  },
];

export default function Process() {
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
            A Seamless <span className="text-[#0f4c81]">Diagnostic Experience</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From booking to results, we've streamlined every step for your convenience
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0f4c81] via-[#1a5f9e] to-[#d4af37]"></div>
            
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-[#0f4c81] to-[#1a5f9e] rounded-full flex items-center justify-center mb-6 shadow-lg">
                      <Icon className="w-9 h-9 text-white" />
                    </div>
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#d4af37] font-bold text-xl border-2 border-[#d4af37] z-20">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="#booking"
            className="inline-block px-10 py-4 bg-gradient-to-r from-[#d4af37] to-[#e8c968] text-[#0a3d6b] font-semibold rounded-full hover:shadow-2xl hover:shadow-[#d4af37]/30 transition-all duration-300 text-lg"
          >
            Start Your Journey Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
