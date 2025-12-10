'use client';

import { motion } from 'framer-motion';
import { Cpu, Zap, Shield, TrendingUp } from 'lucide-react';

const technologies = [
  {
    icon: Cpu,
    title: '3 Tesla MRI',
    description: 'Ultra-high field strength magnetic resonance imaging for superior diagnostic clarity and detail.',
  },
  {
    icon: Zap,
    title: '128-Slice CT',
    description: 'Advanced computed tomography with rapid scanning and minimal radiation exposure.',
  },
  {
    icon: Shield,
    title: 'AI-Powered Analysis',
    description: 'Cutting-edge artificial intelligence assists in diagnostic accuracy and pattern recognition.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Pathology',
    description: 'State-of-the-art laboratory automation with real-time quality control systems.',
  },
];

export default function Technology() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Cutting-Edge <span className="text-[#0f4c81]">Technology</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Investing in the latest medical technology for the most accurate diagnostics
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-video bg-gradient-to-br from-[#0f4c81] to-[#1a5f9e] rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <div className="text-6xl font-bold mb-4 text-[#d4af37]">$50M+</div>
                    <div className="text-2xl font-semibold mb-2">Equipment Investment</div>
                    <p className="text-white/80">
                      Latest generation diagnostic technology from leading manufacturers worldwide
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#d4af37] rounded-3xl opacity-20"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {technologies.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <motion.div
                    key={tech.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0f4c81] to-[#1a5f9e] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{tech.title}</h3>
                      <p className="text-gray-600">{tech.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { value: 'ISO 15189', label: 'Certified Lab' },
              { value: '99.9%', label: 'Accuracy Rate' },
              { value: '24/7', label: 'Service Available' },
              { value: '<24hrs', label: 'Avg. Results Time' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-md text-center"
              >
                <div className="text-3xl font-bold text-[#0f4c81] mb-2">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 bg-gradient-to-r from-gray-50 to-white rounded-3xl p-10 border border-gray-200"
          >
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Continuous Innovation & Upgrades
              </h3>
              <p className="text-gray-600 mb-6">
                We continuously invest in the latest medical technology and training to ensure you receive the most advanced diagnostic care available. Our equipment is regularly updated and maintained to the highest standards.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
                <span className="px-4 py-2 bg-white rounded-full border border-gray-200">Siemens Healthcare</span>
                <span className="px-4 py-2 bg-white rounded-full border border-gray-200">GE Healthcare</span>
                <span className="px-4 py-2 bg-white rounded-full border border-gray-200">Philips Medical</span>
                <span className="px-4 py-2 bg-white rounded-full border border-gray-200">Abbott Diagnostics</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
