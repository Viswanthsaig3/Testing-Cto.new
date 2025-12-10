'use client';

import { motion } from 'framer-motion';
import { Award, GraduationCap, Briefcase } from 'lucide-react';

const doctors = [
  {
    name: 'Dr. Sarah Mitchell',
    title: 'Chief Radiologist',
    specialty: 'MRI & Advanced Imaging',
    experience: '20+ years',
    education: 'Harvard Medical School',
    certifications: 'Board Certified Radiologist',
  },
  {
    name: 'Dr. James Chen',
    title: 'Director of Cardiology',
    specialty: 'Cardiac Diagnostics',
    experience: '18+ years',
    education: 'Johns Hopkins University',
    certifications: 'Fellow, American College of Cardiology',
  },
  {
    name: 'Dr. Emily Rodriguez',
    title: 'Senior Pathologist',
    specialty: 'Laboratory Medicine',
    experience: '15+ years',
    education: 'Stanford Medical School',
    certifications: 'Board Certified Pathologist',
  },
  {
    name: 'Dr. Michael Thompson',
    title: 'Head of Neurology',
    specialty: 'Neuroimaging & Diagnostics',
    experience: '22+ years',
    education: 'Yale School of Medicine',
    certifications: 'Board Certified Neurologist',
  },
];

export default function Team() {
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
            Meet Our <span className="text-[#0f4c81]">Expert Team</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            World-renowned physicians dedicated to your diagnostic excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-gradient-to-b from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="h-48 bg-gradient-to-br from-[#0f4c81] to-[#1a5f9e] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-30"></div>
                <div className="relative w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <div className="text-5xl font-bold text-white">{doctor.name.split(' ')[1][0]}</div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{doctor.name}</h3>
                <p className="text-[#0f4c81] font-semibold mb-3">{doctor.title}</p>
                <p className="text-gray-600 text-sm mb-4">{doctor.specialty}</p>
                
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{doctor.experience}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{doctor.education}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{doctor.certifications}</span>
                  </div>
                </div>
              </div>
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
          <p className="text-gray-600 text-lg mb-6">
            Plus 100+ specialized technicians, nurses, and support staff
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 border-2 border-[#0f4c81] text-[#0f4c81] font-semibold rounded-full hover:bg-[#0f4c81] hover:text-white transition-all duration-300"
          >
            Schedule a Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
