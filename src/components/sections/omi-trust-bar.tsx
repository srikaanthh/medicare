"use client";

import { motion } from 'motion/react';

export function OmiTrustBar() {
  return (
    <section className="bg-[#F5F0EB] border-t border-[#E5E5E5] py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Text */}
          <p className="text-[14px] text-[#666666] text-center lg:text-left max-w-[400px]">
            Trusted pricing data from leading healthcare transparency sources
          </p>

          {/* Data Source Logos */}
          <div className="flex flex-wrap items-center justify-center gap-8">
            {/* CMS */}
            <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 bg-[#003366] rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">C</span>
              </div>
              <span className="text-[14px] font-medium text-[#666666]">CMS Data</span>
            </div>

            <div className="hidden sm:block w-px h-6 bg-[#E5E5E5]" />

            {/* FAIR Health */}
            <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 bg-[#4A6B8A] rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">F</span>
              </div>
              <span className="text-[14px] font-medium text-[#666666]">FAIR Health</span>
            </div>

            <div className="hidden sm:block w-px h-6 bg-[#E5E5E5]" />

            {/* Turquoise Health */}
            <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 bg-[#20B2AA] rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">T</span>
              </div>
              <span className="text-[14px] font-medium text-[#666666]">Turquoise</span>
            </div>

            <div className="hidden sm:block w-px h-6 bg-[#E5E5E5]" />

            {/* Healthcare Bluebook */}
            <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 bg-[#2E86AB] rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">H</span>
              </div>
              <span className="text-[14px] font-medium text-[#666666]">Bluebook</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
