"use client";
import React from "react";
import Mentor1 from "@/assets/images/education/mentors/mentor-1.png";
import Mentor2 from "@/assets/images/education/mentors/mentor-2.png";
import Mentor3 from "@/assets/images/education/mentors/mentor-3.png";
import Mentor4 from "@/assets/images/education/mentors/mentor-4.png";
import Mentor5 from "@/assets/images/education/mentors/mentor-5.png";
import Mentor6 from "@/assets/images/education/mentors/mentor-6.png";
import { MentorType } from "@/types/mentor.types";
import Mentor from "./Mentor";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import './Mentors.css'

const mentorsData: MentorType[] = [
  {
    image: Mentor1,
    name: "Nawaraj Shah",
    role: "Youtuber",
  },
  {
    image: Mentor2,
    name: "Abhijeet Gupta",
    role: "Python Developer",
  },
  {
    image: Mentor3,
    name: "Manoj Deshwal",
    role: "Manager",
  },
  {
    image: Mentor4,
    name: "Ugur Kumcu",
    role: "Software Engineer",
  },
  {
    image: Mentor5,
    name: "Adam Arslan",
    role: "Software Engineer",
  },
  {
    image: Mentor6,
    name: "Karthikeya",
    role: "Software Engineer",
  },
];
export default function Mentors() {

    const [sliderRef] = useKeenSlider({
      mode: "free",
      renderMode: "performance",
      slides: {
        // origin: "auto",
        perView: "auto",
        spacing: 24,
      },
    });
  
  return (
    <section className="px-page-padding-x pt-8 pb-0 mb-20">
      <h1 className="text-fluid-3.5xl font-semibold font-roboto mb-4">
        Learn with top mentors
      </h1>
      <p className="text-sm text-gray-darkest font-roboto mb-9">
        Get connected with best mentors and power you skills easily
      </p>
      <div className="fle flex-col gap-4 bg-white-light py-20">
        <div ref={sliderRef} className="keen-slider">
          {mentorsData.map((mentor, idx) => (
            <div className="keen-slider__slide mentor-slide" key={idx}>
              <Mentor {...mentor} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
