"use client";

import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export function OmiFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How do you get accurate pricing data?",
      answer: "We aggregate pricing data from multiple sources including CMS hospital price transparency files, FAIR Health, and direct hospital chargemasters. All hospitals are now required by law to publish their prices, and we compile this data into an easy-to-compare format."
    },
    {
      question: "How does the insurance coverage calculation work?",
      answer: "When you connect your insurance plan, we use your specific plan details—including deductible, out-of-pocket maximum, co-insurance rates, and network status—to calculate your exact cost at each facility. We update these calculations in real-time as your deductible changes throughout the year."
    },
    {
      question: "Is it really cheaper to travel for medical care?",
      answer: "Often, yes! Even accounting for travel and accommodation costs, many procedures cost 50-80% less in certain states. For a $50,000 procedure, saving $30,000 easily covers a flight and hotel stay. We include a travel cost calculator to help you compare total expenses."
    },
    {
      question: "Are the prices shown negotiated rates or list prices?",
      answer: "We show both! You'll see the hospital's list price, the typical insurance-negotiated rate, and the cash-pay price. This gives you a complete picture so you can make the best decision whether you're using insurance or paying out-of-pocket."
    },
    {
      question: "How accurate are the cost estimates?",
      answer: "Our estimates are based on actual hospital data and are typically within 10-15% of the final bill for standard procedures. Complex cases may vary more. We always recommend confirming the estimate directly with the facility before scheduling."
    },
    {
      question: "Is my insurance information secure?",
      answer: "Absolutely. We use bank-level encryption and are HIPAA compliant. We never store your full insurance details on our servers—we only use them in real-time to calculate your costs. You can disconnect your insurance at any time."
    }
  ];

  return (
    <section className="bg-[#F5F0EB] py-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[12px] uppercase tracking-[0.1em] text-[#666666] mb-4">
            FAQs
          </p>
          <h2 className="font-serif text-[32px] sm:text-[38px] lg:text-[42px] font-normal text-[#1A1A1A]">
            Your questions, answered
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center gap-4 p-5 text-left"
              >
                <div className="w-6 h-6 rounded-full bg-[#F5F5F5] flex items-center justify-center shrink-0">
                  {openIndex === index ? (
                    <Minus className="h-4 w-4 text-[#1A1A1A]" />
                  ) : (
                    <Plus className="h-4 w-4 text-[#1A1A1A]" />
                  )}
                </div>
                <span className={`text-[15px] ${openIndex === index ? 'font-semibold' : 'font-medium'} text-[#1A1A1A]`}>
                  {faq.question}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pl-[52px]">
                      <p className="text-[14px] text-[#666666] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
