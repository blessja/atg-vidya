"use client";
import React from "react";
import Typography from "@/components/Typography/Typography";
import Image from "next/image";
import avatarsImage from "@/assets/images/business/hero/avatars.png";
import aiAvatarsImage from "@/assets/images/business/hero/ai-avatars.png";
import multilingualImage from "@/assets/images/business/hero/multilingual.png";
import heroBg from "@/assets/images/business/hero/hero-bg.png";

const Hero = () => {
  return (
    <section className="relative flex w-full bg-[#FEFEF3] min-h-screen overflow-hidden items-center justify-center py-16 sm:py-20 md:py-24">
      <div className="px-page-padding-x flex w-full max-w-[2500px] flex-col items-center justify-center pb-0">
        {/* Outer rounded background with hero-bg image */}
        <div 
          className="relative w-full rounded-[28px] overflow-hidden px-6 sm:px-8 md:px-12 lg:px-16 pb-0 pt-10 md:pt-14 lg:pt-16"
          style={{
            backgroundImage: `url(${heroBg.src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >

        {/* Main Content - Centered */}
        <div className="relative z-10 flex w-full flex-col items-center text-center mb-12 md:mb-14 lg:mb-16">
          <Typography
            as="h1"
            variant="heading"
            className="leading-tight text-[#2D3748] mb-6"
          >
            Deliver Smarter, Personalized
            <br />
            Learning at Scale
          </Typography>
          
          <Typography
            as="p"
            variant="regularVariant"
            className="leading-normal text-[#4A5568] max-w-[600px] mb-12"
          >
            Vidya provides personalized learning experiences that make courses
            more engaging, accessible, and efficient.
          </Typography>
        </div>

        {/* Avatars Section with provided popup images (no inner white card) */}
        <div className="relative z-10 w-full max-w-[1040px] mx-auto">
          <div className="flex justify-center px-6 sm:px-8 md:px-12 pt-6 md:pt-8">
            <Image
              src={avatarsImage}
              alt="Learners representing different cultures"
              className="w-full max-w-[760px] h-auto select-none pointer-events-none"
              priority
              draggable={false}
            />
          </div>

          {/* Left popup: AI Avatars */}
          <Image
            src={aiAvatarsImage}
            alt="AI Avatars callout"
            className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 w-[140px] md:w-[170px] h-auto select-none pointer-events-none"
            priority
            draggable={false}
          />

          {/* Right popup: Multilingual support */}
          <Image
            src={multilingualImage}
            alt="Multilingual support callout"
            className="absolute -right-4 md:-right-6 top-[65%] w-[180px] md:w-[220px] h-auto select-none pointer-events-none"
            priority
            draggable={false}
          />
        </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;