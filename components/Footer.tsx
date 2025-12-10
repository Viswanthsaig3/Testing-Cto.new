'use client';

import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#0a3d6b] to-[#0f4c81] text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#d4af37] to-[#e8c968] bg-clip-text text-transparent">
              Premium Diagnostics
            </h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Excellence in diagnostic healthcare with cutting-edge technology and world-class expertise.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  Patient Portal
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  Insurance
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  MRI Imaging
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  CT Scanning
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  Laboratory Tests
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  Cardiac Testing
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  Ultrasound
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                  Nuclear Medicine
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-1" />
                <span className="text-white/80">
                  123 Medical Plaza, Suite 500<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-1" />
                <span className="text-white/80">
                  +1 (555) 123-4567
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-1" />
                <span className="text-white/80">
                  info@premiumdiagnostics.com
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-white/20 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/80 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Premium Diagnostics. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-white/80 hover:text-[#d4af37] transition-colors">
                HIPAA Compliance
              </a>
            </div>
          </div>
          <p className="text-white/60 text-sm text-center mt-4 flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-[#d4af37] fill-current" /> for better healthcare
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
