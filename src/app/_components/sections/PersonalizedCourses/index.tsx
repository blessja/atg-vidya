import Typography from "@/components/Typography/Typography";
import React from "react";
import mainImg from "@/assets/images/home/PersonalizedCourses/personalizeSectionImage.jpg";
import mobile1 from "@/assets/images/home/PersonalizedCourses/mobile1.png";
import mobile2 from "@/assets/images/home/PersonalizedCourses/mobile2.png";
import mobile3 from "@/assets/images/home/PersonalizedCourses/mobile3.png";

import Image, { StaticImageData } from "next/image";
import FeatureCard from "./_components/FeatureCard";


interface FeatureCardType {
  id: number;
  heading: string;
  description: string;
  image: StaticImageData;
}
const featureCards: FeatureCardType[] = [
  {
    id: 1,
    heading: "Industry-ready curriculum",
    description:
      "Learn core technologies built around today's most in-demand job roles.",
    image: mobile1,
  },
  {
    id: 2,
    heading: "Personalized experience",
    description:
      "Every course adapts to your needs - helping you master skills faster and more effectively.",
    image: mobile2,
  },
  {
    id: 3,
    heading: "Career learning outcomes",
    description:
      "Every course prepares you for job challenges that makes you ready for the next opportunity",
    image: mobile3,
  },
];
const PersonalizedCourses = () => {
  return (
    <section
      className="relative w-full 
      pb-10
    overflow-hidden
     flex flex-col items-center justify-center"
    >
      <div
        className="relative min-h-[100vh] max-w-[1500px] w-full
         md:px-page-padding-x md:py-20 overflow-hidden flex flex-col items-center"
      >
        <div className="flex flex-col items-start md:items-center gap-4 z-10 mb-6 px-page-padding-x">
          <Typography
            as="h2"
            variant="heading"
            className="font-helvetica text-center w-full text-[56px] leading-[56px] font-medium text-[#1A2233]"
          >
            Build the skills that get you hired
          </Typography>
          <Typography
            as="p"
            className="font-helvetica text-[#3D4C5E] leading-normal font-normal text-left md:text-center "
          >
           Master in-demand tech skills through personalized, AI-guided courses 
            <br className="hidden md:block" /> designed to match your learning style and career goals.
          </Typography>
        </div>

        <Image
          src={mainImg}
          alt="Our courses"
          className="md:rounded-2xl w-full md:max-w-full"
        />

        <div
          className="w-full flex flex-col items-center gap-8 gap-y-16
        pt-18 md:pt-0 
 bg-gradient-to-b from-[#fdf0e0] via-[rgb(253,235,189)] via-90% to-[#fefef3] to-100%
    md:bg-none md:bg-[#fefef3]
         md:mt-8 md:flex-row md:justify-between md:items-start md:gap-0"
        >
          {featureCards.map((card) => (
            <FeatureCard card={card} key={card.id} />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default PersonalizedCourses;
