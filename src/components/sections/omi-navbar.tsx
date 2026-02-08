"use client";

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function OmiNavbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 z-50 w-full border-b border-[#E5E5E5] bg-[#F5F0EB]"
    >
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-1">
          <span className="text-[28px] font-bold text-[#1A1A1A]">Medi</span>
          <span className="text-[18px] font-light text-[#1A1A1A]">Save</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="#how-it-works"
            className="text-[16px] font-medium text-[#1A1A1A] hover:text-[#4A6B8A] transition-colors"
          >
            How It Works
          </Link>
          <Link
            href="/compare"
            className="text-[16px] font-medium text-[#1A1A1A] hover:text-[#4A6B8A] transition-colors"
          >
            Compare Costs
          </Link>
          <Link
            href="#insurance"
            className="text-[16px] font-medium text-[#1A1A1A] hover:text-[#4A6B8A] transition-colors"
          >
            Insurance Insights
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link
            href="/compare"
            className="bg-[#4A6B8A] text-white rounded-full px-6 py-3 text-[14px] font-medium hover:bg-[#3D5A73] transition-colors"
          >
            Find Affordable Care
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#F5F0EB] border-t border-[#E5E5E5]"
        >
          <div className="px-6 py-4 space-y-4">
            <Link
              href="#how-it-works"
              className="block text-[16px] font-medium text-[#1A1A1A]"
              onClick={() => setIsOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/compare"
              className="block text-[16px] font-medium text-[#1A1A1A]"
              onClick={() => setIsOpen(false)}
            >
              Compare Costs
            </Link>
            <Link
              href="#insurance"
              className="block text-[16px] font-medium text-[#1A1A1A]"
              onClick={() => setIsOpen(false)}
            >
              Insurance Insights
            </Link>
            <Link
              href="/compare"
              className="inline-block bg-[#4A6B8A] text-white rounded-full px-6 py-3 text-[14px] font-medium"
              onClick={() => setIsOpen(false)}
            >
              Find Affordable Care
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
