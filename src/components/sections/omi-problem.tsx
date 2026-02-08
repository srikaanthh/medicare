"use client";

import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import Image from 'next/image';

export function OmiProblem() {
  const issues = [
    "Shocked by surprise medical bills?",
    "Unsure what your insurance actually covers?",
    "Paying more than you should for care?",
    "Avoiding treatment due to cost fears?"
  ];

  return (
    <section className="bg-[#F5F0EB] py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left - Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=450&fit=crop"
                alt="Person reviewing medical bills"
                fill
                className="object-cover"
              />
            </div>

            {/* Right - Content */}
            <div className="space-y-6">
              <h2 className="font-serif text-[32px] sm:text-[38px] lg:text-[42px] font-normal text-[#1A1A1A] leading-tight">
                Stop overpaying for healthcare
              </h2>
              <p className="text-[16px] text-[#666666]">
                Americans overpay billions each year simply because they don&apos;t know the true cost of care until the bill arrives.
              </p>

              {/* Checklist */}
              <div className="space-y-4">
                {issues.map((issue, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded border border-[#4A6B8A] flex items-center justify-center">
                      <Check className="h-3 w-3 text-[#4A6B8A]" />
                    </div>
                    <span className="text-[15px] text-[#1A1A1A]">{issue}</span>
                  </motion.div>
                ))}
              </div>

              <button className="bg-[#4A6B8A] text-white rounded-full px-8 py-4 text-[14px] font-medium hover:bg-[#3D5A73] transition-colors">
                Find Affordable Care
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
