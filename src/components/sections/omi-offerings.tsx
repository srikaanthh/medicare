"use client";

import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import Image from 'next/image';

export function OmiOfferings() {
  const offerings = [
    {
      title: "Cost Comparison Tool",
      description: "Search any procedure and instantly compare prices across thousands of hospitals nationwide.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
      buttonText: "Compare Costs",
      buttonStyle: "outline",
      includes: [
        "Real-time pricing from 6,000+ hospitals",
        "Filter by state, city, or zip code",
        "Hospital quality ratings included",
        "Price history and trends"
      ]
    },
    {
      title: "Insurance Coverage Insights",
      description: "Connect your insurance plan and see exactly what you'll owe at each hospital.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=300&fit=crop",
      buttonText: "Check Coverage",
      buttonStyle: "outline",
      includes: [
        "Personalized out-of-pocket estimates",
        "In-network vs out-of-network costs",
        "Deductible tracking",
        "Prior authorization alerts"
      ]
    },
    {
      title: "Doctor & Hospital Finder",
      description: "Find top-rated doctors and facilities offering affordable care for your needs.",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=300&fit=crop",
      buttonText: "Find Affordable Care",
      buttonStyle: "primary",
      includes: [
        "Verified patient reviews",
        "Board certification status",
        "Appointment availability",
        "Travel cost calculator"
      ]
    }
  ];

  return (
    <section className="bg-white py-20" id="insurance">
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
            OUR TOOLS
          </p>
          <h2 className="font-serif text-[36px] sm:text-[42px] lg:text-[48px] font-normal text-[#1A1A1A] mb-4">
            Everything You Need to Save
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#666666] max-w-xl mx-auto">
            Transparent pricing and insurance insights at your fingertips.
          </p>
        </motion.div>

        {/* Offering Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offerings.map((offering, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#F5F5F5] rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-[180px]">
                <Image
                  src={offering.image}
                  alt={offering.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-[18px] font-semibold text-[#1A1A1A]">
                  {offering.title}
                </h3>
                <p className="text-[14px] text-[#666666] leading-relaxed">
                  {offering.description}
                </p>

                {/* Button */}
                <button
                  className={`w-full rounded-full py-3 text-[14px] font-medium transition-colors ${
                    offering.buttonStyle === "primary"
                      ? "bg-[#4A6B8A] text-white hover:bg-[#3D5A73]"
                      : "bg-white text-[#1A1A1A] border border-[#E5E5E5] hover:bg-gray-50"
                  }`}
                >
                  {offering.buttonText}
                </button>

                {/* Includes */}
                <div className="pt-4 border-t border-[#E5E5E5]">
                  <p className="text-[12px] text-[#666666] mb-3">Includes</p>
                  <div className="space-y-2">
                    {offering.includes.map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-[#7CB69D] shrink-0 mt-0.5" />
                        <span className="text-[13px] text-[#1A1A1A]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
