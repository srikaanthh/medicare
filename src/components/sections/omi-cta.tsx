"use client";

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

export function OmiCTA() {
  return (
    <section className="bg-[#F5F0EB] py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 rounded-3xl overflow-hidden"
        >
          {/* Left - Image */}
          <div className="relative h-[300px] lg:h-auto">
            <Image
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=500&fit=crop"
              alt="Happy family with healthcare savings"
              fill
              className="object-cover"
            />
          </div>

          {/* Right - Content */}
          <div className="bg-[#DCC8B8] p-10 lg:p-14 flex flex-col justify-center">
            <h2 className="font-serif text-[28px] sm:text-[32px] lg:text-[38px] font-normal text-[#1A1A1A] mb-4">
              Take control of your healthcare costs
            </h2>
            <p className="text-[16px] text-[#1A1A1A]/70 mb-8 leading-relaxed">
              Join thousands of Americans who are saving money on medical care by making informed decisions. No more surprise bills.
            </p>
            <Link 
              href="/compare"
              className="bg-white text-[#1A1A1A] rounded-full px-8 py-4 text-[14px] font-medium hover:bg-gray-50 transition-colors w-fit"
            >
              Start Comparing Now
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
