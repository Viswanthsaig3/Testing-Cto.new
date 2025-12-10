'use client';

import { motion } from 'framer-motion';
import { Microscope, Activity, Brain, Heart, Bone, Scan, Stethoscope, CircleDot } from 'lucide-react';

const services = [
  {
    icon: Scan,
    title: 'Advanced MRI',
    description: '3T MRI technology for superior imaging clarity and diagnostic accuracy.',
  },
  {
    icon: Activity,
    title: 'CT Scanning',
    description: 'High-resolution computed tomography with minimal radiation exposure.',
  },
  {
    icon: Heart,
    title: 'Cardiac Testing',
    description: 'Comprehensive cardiovascular diagnostics including ECG and stress tests.',
  },
  {
    icon: Brain,
    title: 'Neurological Imaging',
    description: 'Advanced brain and spine imaging for precise neurological assessment.',
  },
  {
    icon: Microscope,
    title: 'Laboratory Testing',
    description: 'Full-spectrum pathology and clinical laboratory services.',
  },
  {
    icon: Bone,
    title: 'Bone Density Scans',
    description: 'DEXA scanning for osteoporosis screening and bone health monitoring.',
  },
  {
    icon: CircleDot,
    title: 'Nuclear Medicine',
    description: 'PET/CT imaging for advanced metabolic and functional assessment.',
  },
  {
    icon: Stethoscope,
    title: 'Ultrasound Services',
    description: '4D ultrasound technology for detailed soft tissue examination.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive <span className="text-[#0f4c81]">Diagnostic Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Cutting-edge technology meets expert care across all specialties
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#0f4c81] to-[#1a5f9e] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
