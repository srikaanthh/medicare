"use client";

import { motion } from 'motion/react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

export function OmiHowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Search for your procedure or condition",
      description: "Enter any medical procedure, condition, or treatment. We'll show you prices from hospitals across the entire United States.",
      cta: "Start Searching",
      ctaType: "button"
    },
    {
      number: "02",
      title: "Compare costs across states & hospitals",
      description: "See real pricing data ranked from lowest to highest. Filter by state, hospital rating, and distance from your location.",
      cta: "View Sample Comparison",
      ctaType: "link"
    },
    {
      number: "03",
      title: "Connect your insurance for personalized costs",
      description: "Link your insurance plan to see exactly what you'll pay out-of-pocket at each facility, including deductibles and co-pays.",
      cta: null,
      ctaType: null,
      badge: "FREE"
    }
  ];

  return (
    <section className="bg-[#F5F0EB] py-20" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-[36px] sm:text-[42px] lg:text-[48px] font-normal text-[#1A1A1A] mb-4">
            How it works
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#666666] max-w-xl mx-auto">
            Find affordable care in three simple steps
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Image with Floating Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#DCC8B8]">
              <Image
                src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=600&h=750&fit=crop"
                alt="Healthcare savings"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating Savings Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 lg:-right-10 bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.1)] w-[240px]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-[#7CB69D]/20 flex items-center justify-center">
                  <span className="text-[24px]">💰</span>
                </div>
                <div>
                  <p className="font-medium text-[14px] text-[#1A1A1A]">Your Savings</p>
                  <p className="text-[12px] text-[#666666]">Hip Replacement</p>
                </div>
              </div>
              <p className="text-[12px] text-[#666666] mb-2">You could save</p>
              <p className="text-[32px] font-bold text-[#7CB69D]">$28,400</p>
              <p className="text-[12px] text-[#666666] mt-2">by choosing Ohio over California</p>
            </motion.div>
          </motion.div>

          {/* Right - Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-12"
              >
                {/* Progress Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-4 top-10 w-0.5 h-full bg-[#E5E5E5]" />
                )}
                
                {/* Step Number */}
                <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#4A6B8A] text-white flex items-center justify-center text-[12px] font-medium">
                  {step.number}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[18px] font-semibold text-[#1A1A1A]">
                      {step.title}
                    </h3>
                    {step.badge && (
                      <span className="bg-[#7CB69D] text-white text-[10px] font-medium px-2 py-1 rounded-full">
                        {step.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[14px] text-[#666666] leading-relaxed">
                    {step.description}
                  </p>
                  {step.cta && (
                    step.ctaType === "button" ? (
                      <button className="bg-[#4A6B8A] text-white rounded-full px-6 py-2.5 text-[13px] font-medium hover:bg-[#3D5A73] transition-colors">
                        {step.cta}
                      </button>
                    ) : (
                      <a href="#" className="inline-flex items-center text-[14px] text-[#4A6B8A] font-medium hover:underline">
                        {step.cta}
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </a>
                    )
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
