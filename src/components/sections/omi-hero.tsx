"use client";

import { motion } from 'motion/react';
import { TrendingDown, MapPin, Shield } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function OmiHero() {
  return (
    <section className="bg-[#F5F0EB] pt-[120px] pb-20 lg:pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <span className="inline-block bg-white rounded-full px-4 py-2 text-[14px] text-[#1A1A1A]">
                Save up to 80% on medical procedures
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="font-serif text-[42px] sm:text-[52px] lg:text-[60px] font-normal leading-[1.1] text-[#1A1A1A]">
              Find affordable healthcare across the US
            </h1>

            {/* Subheadline */}
            <p className="text-[18px] text-[#666666] leading-relaxed max-w-[500px]">
              Compare medical costs across states, discover where your treatment costs less, and see exactly what your insurance covers all in one place.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/compare"
                className="bg-[#4A6B8A] text-white rounded-full px-8 py-4 text-[14px] font-medium hover:bg-[#3D5A73] transition-colors"
              >
                Compare Costs Now
              </Link>
              <button className="bg-transparent text-[#4A6B8A] border border-[#4A6B8A] rounded-full px-8 py-4 text-[14px] font-medium hover:bg-[#4A6B8A]/10 transition-colors">
                Check My Insurance
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-[14px] text-[#1A1A1A]">
                <TrendingDown className="h-5 w-5" />
                <span>Average savings of $12,000+ per procedure</span>
              </div>
              <div className="flex items-center gap-3 text-[14px] text-[#1A1A1A]">
                <MapPin className="h-5 w-5" />
                <span>Compare prices across all 50 states</span>
              </div>
              <div className="flex items-center gap-3 text-[14px] text-[#1A1A1A]">
                <Shield className="h-5 w-5" />
                <span>Real-time insurance coverage insights</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Image + Floating Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#DCC8B8]">
              <Image
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=750&fit=crop"
                alt="Doctor consultation"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Floating Cost Comparison Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -left-6 lg:-left-12 bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.1)] w-[300px]"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-medium text-[14px] text-[#1A1A1A]">Knee Replacement Cost</span>
                <span className="text-[12px] text-[#7CB69D] bg-[#7CB69D]/10 px-2 py-1 rounded-full">Save 65%</span>
              </div>

              <div className="border-t border-[#E5E5E5] my-3" />

              {/* Cost Comparison */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#E8A5A5]" />
                    <span className="text-[13px] text-[#1A1A1A]">Florida</span>
                  </div>
                  <span className="text-[15px] font-semibold text-[#E8A5A5]">$52,000</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#7CB69D]" />
                    <span className="text-[13px] text-[#1A1A1A]">Ohio</span>
                  </div>
                  <span className="text-[15px] font-semibold text-[#7CB69D]">$18,200</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#4A6B8A]" />
                    <span className="text-[13px] text-[#1A1A1A]">Oklahoma</span>
                  </div>
                  <span className="text-[15px] font-semibold text-[#4A6B8A]">$21,500</span>
                </div>
              </div>

              {/* Insurance Coverage */}
              <div className="bg-[#F5F5F5] rounded-lg p-3">
                <p className="text-[11px] text-[#666666] mb-1">Your insurance covers</p>
                <p className="text-[18px] font-bold text-[#1A1A1A]">$14,500 <span className="text-[12px] font-normal text-[#666666]">in Ohio</span></p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
