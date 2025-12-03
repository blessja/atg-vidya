"use client";
import Image from "next/image";
import Typography from "@/components/Typography/Typography";

import card10 from "@/assets/images/business/smarter-courses/10+.png";
import card50 from "@/assets/images/business/smarter-courses/50.png";
import card4x from "@/assets/images/business/smarter-courses/4x.png";
import card30 from "@/assets/images/business/smarter-courses/30.png";
import linePattern from "@/assets/images/business/smarter-courses/line pattern.png";

const SmarterCourses = () => {
  return (
    <section className="w-full bg-[#FEFEF3] py-16 sm:py-20 md:py-24">
      <div className="px-page-padding-x mx-auto w-full max-w-[1500px] relative">
        
        {/* Line Pattern Background */}
        <div className="absolute ml-50 inset-0 -z-0 pointer-events-none">
          <Image
            src={linePattern}
            alt="Line pattern background"
            fill
            className="object-contain opacity-50"
            quality={100}
          />
        </div>
        
        {/* Top Row: Title and Cards */}
        <div className="flex flex-col lg:flex-row items-start mb-10 relative z-10">
          {/* Left Section - Title */}
          <div className="flex-1 mt-6">
            <Typography
              as="h2"
              variant="headingVarient"
              className="leading-tight text-[#1E293B]"
            >
              Smarter courses,
              <br />
              Stronger outcomes
            </Typography>
          </div>

          {/* Right Section - First Row Cards */}
          <div className="flex gap-6 lg:ml-auto lg:mr-[200px] ">
            <Image
              src={card10}
              alt="10+ languages supported"
              width={220}
              height={180}
            />
            <Image
              src={card50}
              alt="50% faculty workload reduced"
              width={220}
              height={180}
            />
          </div>
        </div>

        {/* Bottom Row: Text and Cards */}
        <div className="flex flex-col lg:flex-row items-start gap-10 relative z-10">
          {/* Left Section - Discover Text */}
          <div className="flex-1 max-w-[360px] mt-24">
            <Typography
              as="p"
              variant="regularVariant"
              className="text-[#1668E4]"
            >
              Discover how personalization drives
            </Typography>
            <Typography
              as="p"
              variant="regularVariant"
              className="text-[#64748B]"
            >
              better learning outcomes and growth.
            </Typography>
          </div>

          {/* Right Section - Second Row Cards (offset to left) */}
          <div className="flex gap-6 ml-50">
            <Image
              src={card4x}
              alt="4x increase in student engagement"
              width={220}
              height={180}
            />
            <Image
              src={card30}
              alt="30% improvement in course completion"
              width={220}
              height={180}
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default SmarterCourses;
