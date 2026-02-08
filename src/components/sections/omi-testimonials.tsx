"use client";

import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import Image from 'next/image';

export function OmiTestimonials() {
  const testimonials = [
    {
      type: "text",
      name: "Jennifer M.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      rating: 5,
      quote: "I needed a hip replacement and was quoted $58,000 in California. MediSave showed me the same procedure in Ohio for $19,000. I flew there, got amazing care, and still saved over $35,000!",
      location: "Los Angeles, CA"
    },
    {
      type: "stat",
      value: "$28,400",
      label: "Average savings per user"
    },
    {
      type: "text",
      name: "Robert K.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      rating: 5,
      quote: "Finally understood what my insurance actually covers. The breakdown showed me I was about to pay $8,000 more than necessary by going to an out-of-network hospital.",
      location: "Miami, FL"
    },
    {
      type: "text",
      name: "Sarah T.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      rating: 5,
      quote: "My son needed an MRI. Local hospital wanted $3,200. MediSave found an imaging center 20 minutes away for $450. Same quality, 86% savings.",
      location: "Houston, TX"
    },
    {
      type: "stat",
      value: "50+",
      label: "States compared"
    },
    {
      type: "text",
      name: "Michael P.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      rating: 5,
      quote: "The insurance insights feature is incredible. I can see exactly what I'll owe before booking any appointment. No more surprise bills!",
      location: "Phoenix, AZ"
    }
  ];

  return (
    <section className="bg-[#F5F0EB] py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-[32px] sm:text-[38px] lg:text-[42px] font-normal text-[#1A1A1A] mb-6">
            Americans are saving thousands on healthcare
          </h2>
          <button className="bg-[#4A6B8A] text-white rounded-full px-8 py-4 text-[14px] font-medium hover:bg-[#3D5A73] transition-colors">
            Start Saving Today
          </button>
        </motion.div>

        {/* Testimonial Grid - Masonry Style */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="break-inside-avoid"
            >
              {item.type === "text" ? (
                <div className="bg-white rounded-2xl p-6 space-y-4">
                  {/* Header */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <Image
                        src={item.avatar || ''}
                        alt={item.name || ''}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-[14px] text-[#1A1A1A]">{item.name}</p>
                      <div className="flex gap-0.5">
                        {Array.from({ length: item.rating || 0 }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-[#F5B041] text-[#F5B041]" />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-[14px] text-[#666666] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  {/* Location */}
                  <p className="text-[12px] text-[#999999]">{item.location}</p>
                </div>
              ) : (
                <div className="bg-[#4A6B8A] rounded-2xl p-8 text-center">
                  <p className="text-[42px] font-bold text-white mb-2">{item.value}</p>
                  <p className="text-[14px] text-white/80">{item.label}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
