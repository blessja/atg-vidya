import Typography from "@/components/Typography/Typography";
import { Faq } from "@/types/courseDetail.types";
import Image from "next/image";
import React, { useState } from "react";
import AddIcon from "@/assets/icons/course/plus.svg";
import MinusIcon from "@/assets/icons/course/minus.svg";

export default function FaqItem({  answer, question }: Faq) {
  const [active, setActive] = useState(false);

  const toggleAccordion = () => {
    setActive(!active);
  };

  return (
    <div className="rounded-xl py-3 px-3">
      <button
        onClick={toggleAccordion}
        className="w-full mb-2 flex justify-between items-center gap-5 text-left"
      >
        <Typography
          className={`text-gray-darkest font-roboto flex-1 font-semibold ${
            active ? "text-primary" : "text-black"
          } `}
        >
          {question}
        </Typography>
        <Image
          src={active ? MinusIcon : AddIcon}
          className={`h-5 w-5 transition-transform duration-300`}
          alt="chevron_down"
        />
      </button>

      <div
        className={`transition-all duration-300 overflow-hidden ${
          active ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <Typography
          variant="small"
          className="text-gray-darkest font-roboto font-normal leading-6"
        >
          {answer}
        </Typography>
      </div>
    </div>
  );
}
