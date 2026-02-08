"use client";

import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export function OmiMarkers() {
  const procedures = [
    {
      title: "Knee Replacement",
      lowestPrice: "$18,200",
      highestPrice: "$65,000",
      savings: "Save up to 72%",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=500&fit=crop"
    },
    {
      title: "MRI Scan",
      lowestPrice: "$400",
      highestPrice: "$3,500",
      savings: "Save up to 89%",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&h=500&fit=crop"
    },
    {
      title: "Colonoscopy",
      lowestPrice: "$800",
      highestPrice: "$4,200",
      savings: "Save up to 81%",
      image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=400&h=500&fit=crop"
    },
    {
      title: "Appendectomy",
      lowestPrice: "$8,500",
      highestPrice: "$42,000",
      savings: "Save up to 80%",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=500&fit=crop"
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10"
        >
          <h2 className="font-serif text-[28px] sm:text-[32px] lg:text-[36px] font-normal text-[#1A1A1A] max-w-lg">
            See how much you could save on common procedures
          </h2>
          <button className="bg-[#4A6B8A] text-white rounded-full px-6 py-3 text-[14px] font-medium hover:bg-[#3D5A73] transition-colors shrink-0">
            Compare All Procedures
          </button>
        </motion.div>

        {/* Procedure Cards - Horizontal Scroll on Mobile */}
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-4 snap-x snap-mandatory">
          {procedures.map((procedure, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-2xl overflow-hidden min-w-[260px] lg:min-w-0 aspect-[3/4] group snap-center"
            >
              {/* Background Image */}
              <Image
                src={procedure.image}
                alt={procedure.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Savings Badge */}
              <div className="absolute top-4 right-4">
                <span className="bg-[#7CB69D] text-white text-[11px] font-medium px-3 py-1 rounded-full">
                  {procedure.savings}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-[16px] font-semibold text-white mb-2">{procedure.title}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[24px] font-bold text-[#7CB69D]">{procedure.lowestPrice}</span>
                  <span className="text-[14px] text-white/60">to</span>
                  <span className="text-[18px] text-white/80 line-through">{procedure.highestPrice}</span>
                </div>
              </div>

              {/* CTA Button */}
              <button className="absolute bottom-5 right-5 w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors">
                <ArrowRight className="h-5 w-5 text-[#1A1A1A]" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
