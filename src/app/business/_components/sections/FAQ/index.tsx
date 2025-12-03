"use client";
import React, { useState } from "react";
import Typography from "@/components/Typography/Typography";
import { GoChevronDown, GoChevronRight } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";
import faqBg from "@/assets/images/faq/faq-bg.png";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

// Business-focused FAQ data
const faqData: FAQItem[] = [
  {
    id: 1,
    question: "What does Vidya provide?",
    answer: "Vidya delivers AI-powered personalized courses, adaptive content, and multilingual support. These features ensure learning is tailored to each learner's goals, style, and language.",
  },
  {
    id: 2,
    question: "Can Vidya scale for large teams?",
    answer: "Yes. The AI-driven platform can deliver personalized learning experiences simultaneously, without requiring additional faculty effort, making it ideal for growing teams.",
  },
  {
    id: 3,
    question: "How do AI avatars enhance the learning experience?",
    answer: "AI avatars deliver content in a natural tone and multiple languages, making courses more interactive, relatable, and easier to understand.",
  },
  {
    id: 4,
    question: "Can Vidya support teams with diverse language needs?",
    answer: "Absolutely. Vidya supports 10+ languages, ensuring all learners can access content in their preferred language with natural, clear communication.",
  },
  {
    id: 5,
    question: "How does Vidya reduce workload for trainers?",
    answer: "By automating course delivery and personalization, Vidya reduces repetitive tasks, allowing trainers to focus on strategic initiatives and learner engagement.",
  },
];

interface FAQItemProps {
  faq: FAQItem;
  defaultOpen?: boolean;
}

const FAQItemComponent = ({ faq, defaultOpen = false }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  return (
    <div className={`rounded-[20px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.08)]`}>
      <div className={`bg-white/90 backdrop-blur-sm rounded-[20px] `}>
        <button
          className="w-full px-6 md:px-8 py-5 md:py-6 text-left flex items-center justify-between hover:bg-white/50 transition-colors duration-200"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <div className="pr-6 flex-1">
            <Typography
              as="h3"
              variant="regularVariant"
              className="font-semibold text-[#1E293B]"
            >
              {faq.question}
            </Typography>
          </div>

          <div className="flex-shrink-0">
            {isOpen ? (
              <div className="w-8 h-8 bg-[#1668E4] text-white rounded-full flex items-center justify-center">
                <GoChevronDown className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-8 h-8 bg-transparent text-[#64748B] rounded-full flex items-center justify-center">
                <GoChevronRight className="w-4 h-4" />
              </div>
            )}
          </div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-6 md:px-8 pb-5 md:pb-6">
                <Typography
                  as="p"
                  variant="regularVariant"
                  className="text-[#64748B] leading-relaxed"
                >
                  {faq.answer}
                </Typography>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const FAQ = () => {
  return (
    <section 
      className="w-full bg-[#FEFEF3] py-24 relative overflow-hidden"
      style={{
        backgroundImage: `url(${faqBg.src})`,
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >

      <div className="px-page-padding-x mx-auto max-w-[1200px]">
        {/* Header */}
        <div className="text-center mb-12">
          <Typography
            as="h2"
            variant="heading"
            className="font-helvetica font-bold mb-6 text-[34px] md:text-[40px] lg:text-[44px] text-[#0B1220]"
          >
            Frequently Asked Questions (FAQs)
          </Typography>
          <Typography
            as="p"
            variant="regular"
            className="font-helvetica text-[#4B5563] max-w-[820px] mx-auto"
          >
            Have questions about implementing Vidya in your organization?
            Find answers to common questions below.
          </Typography>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqData.map((faq) => (
            <FAQItemComponent key={faq.id} faq={faq} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;