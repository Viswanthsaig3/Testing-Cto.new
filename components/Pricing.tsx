'use client';

import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

const packages = [
  {
    name: 'Essential Health',
    price: '299',
    description: 'Perfect for routine health monitoring and preventive care',
    features: [
      'Complete Blood Count (CBC)',
      'Lipid Profile',
      'Blood Sugar Testing',
      'Basic Metabolic Panel',
      'Urinalysis',
      'Digital X-Ray (1 area)',
      'Same-day results',
      'Online report access',
    ],
    popular: false,
  },
  {
    name: 'Comprehensive Care',
    price: '799',
    description: 'Our most popular package for thorough health assessment',
    features: [
      'All Essential Health tests',
      'Complete Thyroid Panel',
      'Liver & Kidney Function',
      'Cardiac Enzyme Test',
      'Vitamin D & B12 levels',
      'CT Scan (1 area)',
      'Ultrasound (1 area)',
      'Detailed consultation',
      'Priority scheduling',
      '24/7 support',
    ],
    popular: true,
  },
  {
    name: 'Premium Executive',
    price: '1,999',
    description: 'Ultimate diagnostic package with advanced imaging',
    features: [
      'All Comprehensive tests',
      'Full Body MRI Scan',
      'Advanced Cardiac Testing',
      'PET/CT Scan',
      'Genetic Screening Panel',
      'Bone Density Scan',
      'Complete Cancer Markers',
      'Neurological Assessment',
      'Dedicated care coordinator',
      'Annual follow-up included',
      'VIP scheduling',
      'Concierge service',
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transparent <span className="text-[#0f4c81]">Pricing Packages</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-4">
            Choose the package that best fits your health needs
          </p>
          <p className="text-sm text-gray-500">
            Insurance accepted • Flexible payment plans available
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 ${
                pkg.popular
                  ? 'bg-gradient-to-br from-[#0f4c81] to-[#1a5f9e] text-white shadow-2xl scale-105 border-4 border-[#d4af37]'
                  : 'bg-gray-50 text-gray-900 shadow-lg hover:shadow-xl transition-shadow duration-300'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#d4af37] to-[#e8c968] text-[#0a3d6b] px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-2xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-gray-900'}`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm ${pkg.popular ? 'text-white/80' : 'text-gray-600'}`}>
                  {pkg.description}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className={`text-5xl font-bold ${pkg.popular ? 'text-[#d4af37]' : 'text-[#0f4c81]'}`}>
                    ${pkg.price}
                  </span>
                  <span className={`ml-2 ${pkg.popular ? 'text-white/80' : 'text-gray-600'}`}>
                    per visit
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      pkg.popular ? 'text-[#d4af37]' : 'text-[#0f4c81]'
                    }`} />
                    <span className={`text-sm ${pkg.popular ? 'text-white/90' : 'text-gray-700'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#e8c968] text-[#0a3d6b] hover:shadow-xl'
                    : 'bg-gradient-to-r from-[#0f4c81] to-[#1a5f9e] text-white hover:shadow-lg'
                }`}
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-4">
            Need a custom package? We can create a personalized diagnostic plan for you.
          </p>
          <a
            href="#contact"
            className="inline-block text-[#0f4c81] font-semibold hover:text-[#1a5f9e] transition-colors"
          >
            Contact us for custom pricing →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
