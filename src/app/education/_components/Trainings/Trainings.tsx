import React from "react";
import Training1 from "@/assets/images/education/trainings/training-1.svg";
import Training2 from "@/assets/images/education/trainings/training-2.svg";
import Training3 from "@/assets/images/education/trainings/training-3.svg";
import Training4 from "@/assets/images/education/trainings/training-4.svg";
import Training from "./Training";

const trainings = [
  {
    title: "Guarantee Internships",
    image: Training1,
    description: "Best for learners looking for jobs.",
  },
  {
    title: "Doubt Sessions",
    image: Training2,
    description: "To help you with your doubts and unanswered questions",
  },
  {
    title: "Mock Interview",
    image: Training3,
    description: "Best for learners looking for jobs.",
  },
  {
    title: "Industry Project",
    image: Training4,
    description: "To help you launch your career",
  },
];

export default function Trainings() {
  return (
    <section className="px-page-padding-x pt-8 pb-0 mb-20">
      <h1 className="text-fluid-3.5xl font-semibold font-roboto mb-4">
        The trainings advantage
      </h1>
      <p className="text-sm text-gray-darkest font-roboto mb-9">
        100% online courses led in dynamic learning environment
      </p>
      <div className="flex flex-col gap-4 lg:flex-row lg:gap-10 lg:flex-wrap lg:justify-between">
        {trainings.map((training, idx) => (
          <Training {...training} key={idx} />
        ))}
      </div>
    </section>
  );
}
