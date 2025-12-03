import React from "react";
import Image from "next/image";
import Typography from "@/components/Typography/Typography";
import Button from "@/components/Button/Button";
import IllustrationPhone from "@/assets/icons/education/hero.svg";
import TriangleGreen from "@/assets/icons/education/triangle-green.svg";
import TriangleOrange from "@/assets/icons/education/triangle-orange.svg";
import TriangleYellow from "@/assets/icons/education/triangle-yellow.svg";

const languages = [
  "Graphic Design",
  "Python",
  "Animation",
  "C#",
  "Civil Engineer",
  "Architect",
  "Music Production",
  "Cafe",
  "UI Design",
  "Marketing",
  "Video Editing",
  "Nutrition",
];
export default function Hero() {
  return (
    <div className="flex flex-col items-center pb-12 gap-5 lg:flex-row-reverse lg:px-20 lg:items-start">
      {/* CONTENT LEFT HERO */}
      <section className="lg:flex-1">
        <Image
          src={IllustrationPhone}
          alt="ilustration_phone"
          className="w-full max-h-[400px] lg:w-full lg:h-[full] lg:max-h-[820px]"
        />
      </section>
      {/* CONTENT RIGHT HERO */}
      <section className="lg:flex-1 px-4 lg:px-0 lg:pt-20">
        <h1 className="text-fluid-4.5xl text-primary font-bold mb-3 font-roboto leading-[88px] lg:mb-6">
          Learn <span className="text-black font-normal"> with a </span>{" "}
          Guaranteed Internship
        </h1>
        <p className="text-gray-darkest text-sm leading-5 mb-6 font-roboto lg:text-base lg:mb-10">
          Vidya teaches you job-oriented skills with different
          certification paths. We provide training courses in the following
          domains.
        </p>

        <div className="overflow-x-auto w-full snap-x scroll-smooth mb-10 lg:mb-20">
          <div className="flex gap-4 whitespace-nowrap px-4 lg:flex-wrap lg:px-0">
            {languages?.map((language: string) => (
              <Button
                className="px-3 py-1 bg-white rounded-full hover:bg-white/90 border border-[#CED4DA] shrink-0 snap-start lg:py-3 lg:px-6"
                key={language}
              >
                <Typography className="font-medium text-black">
                  {language}
                </Typography>
              </Button>
            ))}
          </div>
        </div>

        <div className="px-6 flex flex-col gap-8 lg:flex-row lg:gap-16">
          <div className="relative">
            <Image src={TriangleOrange} alt="triangle" className="absolute left-[-26px] top-0 -z-10" />
            <h3 className="text-4.5xl leading-12 font-medium">5,356</h3>
            <p>Student taught</p>
          </div>
          <div className="relative">
            <Image src={TriangleGreen} alt="triangle" className="absolute left-[-26px] top-0 -z-10" />
            <h3 className="text-4.5xl leading-12 font-medium">1,320+</h3>
            <p>Internship provided</p>
          </div>
          <div className="relative">
            <Image src={TriangleYellow} alt="triangle" className="absolute left-[-26px] top-0 -z-10" />
            <h3 className="text-4.5xl leading-12 font-medium">20</h3>
            <p>Career fields</p>
          </div>
        </div>
      
      </section>
    </div>
  );
}
