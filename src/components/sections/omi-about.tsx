"use client";

import { motion } from 'motion/react';
import Image from 'next/image';

export function OmiAbout() {
  return (
    <section className="bg-[#F5F0EB] py-20" id="compare">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[12px] uppercase tracking-[0.1em] text-[#666666] mb-4">
            WHY MEDISAVE
          </p>
          <h2 className="font-serif text-[36px] sm:text-[42px] lg:text-[48px] font-normal text-[#1A1A1A] mb-4">
            Healthcare Costs Vary Wildly by Location
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#666666] max-w-2xl mx-auto">
            The same procedure can cost 5x more depending on which state or hospital you choose. We help you find the best care at the best price.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Card - Blue Background */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#4A6B8A] rounded-2xl p-8 lg:p-10"
          >
            <div className="flex flex-col lg:flex-row gap-6 items-start">
              <div className="flex-1">
                <h3 className="font-serif text-[28px] lg:text-[32px] text-white mb-4">
                  Compare Costs Instantly
                </h3>
                <p className="text-[16px] text-white/80 leading-relaxed">
                  Search for any procedure, condition, or treatment. See real prices from hospitals across all 50 states, ranked from lowest to highest.
                </p>
              </div>
              {/* Floating Card */}
              <div className="bg-white rounded-xl p-4 w-full lg:w-[200px] shadow-lg">
                <p className="text-[12px] text-[#666666] mb-3">Jaundice Treatment</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#1A1A1A]">Ohio</span>
                    <span className="text-[13px] font-semibold text-[#7CB69D]">$2,400</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#1A1A1A]">Texas</span>
                    <span className="text-[13px] font-semibold text-[#4A6B8A]">$4,800</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#1A1A1A]">Florida</span>
                    <span className="text-[13px] font-semibold text-[#E8A5A5]">$12,000</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Card - Beige Background */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#DCC8B8] rounded-2xl p-8 lg:p-10"
          >
            <h3 className="font-serif text-[28px] lg:text-[32px] text-[#1A1A1A] mb-4">
              Know Your Insurance Coverage
            </h3>
            
            {/* Floating Card */}
            <div className="bg-white rounded-xl p-4 shadow-lg mb-6">
              <p className="text-[12px] text-[#666666] mb-3">Your Coverage Breakdown</p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#7CB69D]/20 flex items-center justify-center shrink-0">
                    <span className="text-[12px]">✓</span>
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-[#1A1A1A]">Insurance Pays</p>
                    <p className="text-[11px] text-[#666666]">$8,500 (70% coverage)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#E8A5A5]/20 flex items-center justify-center shrink-0">
                    <span className="text-[12px]">$</span>
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-[#1A1A1A]">Your Out-of-Pocket</p>
                    <p className="text-[11px] text-[#666666]">$3,650 after deductible</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#4A6B8A]/20 flex items-center justify-center shrink-0">
                    <span className="text-[12px]">📍</span>
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-[#1A1A1A]">In-Network Hospital</p>
                    <p className="text-[11px] text-[#666666]">Cleveland Clinic, Ohio</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[14px] text-[#1A1A1A]/70">
              Connect your insurance to see exactly what you&apos;ll pay at each hospital before you book.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
