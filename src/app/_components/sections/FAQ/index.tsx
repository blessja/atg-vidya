"use client";
import { GoChevronDown } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import Typography from "@/components/Typography/Typography";

interface QuestionType {
  name: string;
  ans: string;
  id: number;
}

interface QuestionCardProp {
  ques: QuestionType;
}

const questions = [
  {
    id: 1,
    name: "What makes Vidya’s courses different from traditional online courses?",
    ans: "Vidya offers personalized AI-driven learning. Unlike static courses, our content adapts to your learning style, pace, language, and career goals — ensuring you stay ahead in a fast-changing job market.",
  },
  {
    id: 2,
    name: "Who can benefit from Vidya?",
    ans: "Vidya is designed for students, working professionals, career switchers, and lifelong learners. We also partner with schools, colleges, and training institutes that want to provide future-ready education.",
  },
  {
    id: 3,
    name: "How does the personalization work?",
    ans: "We begin with a personalization quiz where learners share their background, goals, and preferences. Based on this, our AI designs a customized course path and keeps updating it as new skills and technologies emerge.",
  },
  {
    id: 4,
    name: "Is Vidya available in multiple languages?",
    ans: "Yes, Vidya is available in multiple languages, including English, Hindi, Marathi, and more, so users can experience the platform in their preferred language.",
  },
];

const QuestionCard = ({ ques }: QuestionCardProp) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="text-black flex flex-col justify-center w-full max-w-[1500px]
       rounded-[16px] bg-[#fff] shadow-[0px_5px_15px_0px_rgba(25,33,61,0.06)] 
       py-5 px-8 font-[Inter] cursor-pointer"
      onClick={() => {
        setOpen(!open);
      }}
    >
      {/* question */}
      <div className="flex w-full justify-between items-center">
        <p className="text-black font-helvetica font-medium leading-7 text-[20px]">
          {ques.name}
        </p>
        <button
          className={`px-1 py-1 rounded-full ${
            !open
              ? "bg-[#f1f2f9]"
              : "bg-gradient-to-b from-[#4DA5FF] to-[#1668E4]"
          } cursor-pointer transition duration-300`}
        >
          <GoChevronDown
            size={22}
            className={`${
              !open ? "rotate-270 text-black" : "rotate-360 text-white"
            } transition duration-300`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 10, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p
              className="text-gray-500 font-helvetica text-[16px] 2xl:text-[20px] 
            font-normal leading-relaxed mt-3 w-[95%]"
            >
              {ques.ans}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  return (
    <section
      className={`w-full min-h-[90vh] 
        bg-cover bg-no-repeat bg-center rounded-[24px]
         pt-20 pb-30
         flex flex-col items-center justify-start
         px-4 sm:px-6
         `}
    >
      <Typography
        as="h4"
        variant="heading"
        className="text-black
        leading-tight md:leading-normal
       w-full
       text-center font-medium font-helvetica"
      >
        Frequently Asked <br className="block md:hidden" /> Questions (FAQ)
      </Typography>

      <div className="w-[90%] sm:w-[70%] md:w-[70%] lg:w-[80%] py-2 mt-8 flex flex-col gap-8 2xl:gap-16">
        {questions.map((ques) => (
          <QuestionCard key={ques.id} ques={ques} />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
