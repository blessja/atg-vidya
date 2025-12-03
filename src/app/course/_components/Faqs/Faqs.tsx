"use client";

import { useGetFaqs } from "@/api/courses/courses";
import { Faq } from "@/types/courseDetail.types";
import React from "react";
import FaqItem from "./Faq";

export default function Faqs() {
  const { faqs } = useGetFaqs();

  return (
    <div className="mb-10">
      {faqs.map((faq: Faq) => {
        return <FaqItem {...faq} key={faq.id} />;
      })}
    </div>
  );
}
