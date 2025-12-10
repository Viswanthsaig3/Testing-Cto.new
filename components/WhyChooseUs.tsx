'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Users, Clock, Award, Shield, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'World-Class Expertise',
    description: 'Board-certified physicians with decades of combined experience in diagnostic medicine.',
  },
  {
    icon: Sparkles,
    title: 'Latest Technology',
    description: 'State-of-the-art equipment including 3T MRI, 128-slice CT, and advanced AI diagnostics.',
  },
  {
    icon: Clock,
    title: 'Rapid Turnaround',
    description: 'Same-day results for most tests with 24/7 emergency diagnostic services available.',
  },
  {
    icon: Shield,
    title: 'Absolute Accuracy',
    description: '99.9% diagnostic accuracy rate backed by dual-read protocols and AI verification.',
  },
  {
    icon: Users,
    title: 'Patient-Centered Care',
    description: 'Personalized attention with dedicated care coordinators guiding you through every step.',
  },
  {
    icon: CheckCircle2,
    title: 'Insurance Partners',
    description: 'We work with all major insurance providers for hassle-free billing and claims.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-[#0f4c81]">Premium Diagnostics</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the difference that excellence makes in your healthcare journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0f4c81]/5 to-[#d4af37]/5 rounded-2xl transform group-hover:scale-105 transition-transform duration-300"></div>
                  <div className="relative p-8 h-full">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#e8c968] rounded-xl flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 bg-gradient-to-br from-[#0f4c81] to-[#1a5f9e] rounded-3xl p-12 text-center text-white"
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by Healthcare Professionals Nationwide
            </h3>
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              Our commitment to excellence has made us the preferred diagnostic partner for physicians and medical institutions across the country.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div>
                <div className="text-4xl font-bold text-[#d4af37] mb-2">50K+</div>
                <div className="text-white/80">Patients Served</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#d4af37] mb-2">98%</div>
                <div className="text-white/80">Satisfaction Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#d4af37] mb-2">25+</div>
                <div className="text-white/80">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#d4af37] mb-2">100+</div>
                <div className="text-white/80">Expert Staff</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
