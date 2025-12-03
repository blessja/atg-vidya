import React from "react";
import Image from "next/image";
import Typography from "@/components/Typography/Typography";
import topScreen from "@/assets/images/business/features/personalized experience.png";
import iconVideo from "@/assets/images/business/features/video lecture.png";
import iconAdaptive from "@/assets/images/business/features/adaptive-logo.png";
import imgLanguage from "@/assets/images/business/features/language.png";
import imgUnified from "@/assets/images/business/features/unified quality 1.png";

const Features = () => {
  return (
    <section className="w-full bg-[#FEFEF3] py-16 sm:py-20 md:py-24">
      <div className="max-w-[1500px] mx-auto px-page-padding-x">

        {/* Header */}
        <div className="mb-10 md:mb-14 lg:mb-16 grid grid-cols-1 md:grid-cols-[auto,1fr] items-start gap-4">
          <Typography as="h2" variant="headingVarient" className="font-helvetica font-bold">
            What <span className="text-primary">Vidya</span> 
            <br />delivers
          </Typography>
          <Typography as="p" variant="regularVariant" className="text-[#3D4C5E] md:justify-self-end md:text-right max-w-[420px]">
            Smarter learning solutions that scale with your needs to drive performance.
          </Typography>
        </div>

        {/* Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          
          {/* Personalized Learning */}
          <div 
            className="col-span-1 lg:col-span-2 rounded-[24px] ring-1 ring-black/5 shadow-[0_8px_24px_rgba(0,0,0,0.06)] px-6 sm:px-8 md:px-12 lg:px-14 pt-8 md:pt-10 lg:pt-12 flex flex-col lg:flex-row items-center justify-between gap-8"
            style={{
              background: 'linear-gradient(180deg, rgba(255, 254, 241, 0.8) 0%, rgba(254, 254, 219, 0.8) 50%, rgba(253, 253, 184, 0.8) 100%)'
            }}
          >
            <div className="flex-1">
              <Typography
                as="h3"
                variant="subheading"
                className="font-semibold mb-4"
              >
                Personalized Learning
              </Typography>
              <Typography
                as="p"
                variant="regularVariant"
                className="text-[#3D4C5E] max-w-[520px] mb-8"
              >
                Deliver AI-driven courses that personalize to users’ needs, language, and goals.
              </Typography>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                    <Image src={iconVideo} alt="Video lectures" width={48} height={48} className="object-contain flex-shrink-0" />
                  <div>
                    <Typography as="h4" variant="smallBold">
                      AI-powered video lectures
                    </Typography>
                    <Typography as="p" variant="small" className="text-[#3D4C5E]">
                      Get AI-driven video lectures tailored to course content and learner needs.
                    </Typography>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                    <Image src={iconAdaptive} alt="Adaptive flow" width={48} height={48} className="object-contain flex-shrink-0" />
                  <div>
                    <Typography as="h4" variant="smallBold">
                      Adaptive content flow
                    </Typography>
                    <Typography as="p" variant="small" className="text-[#3D4C5E]">
                      Adapts to learning style for better engagement.
                    </Typography>
                  </div>
                </div>
              </div>
            </div>

            {/* Right image as bare image element (no wrapper bg) */}
            <div className="flex-1 flex justify-center">
              <Image
                src={topScreen}
                alt="Personalized experience"
                width={920}
                height={690}
                priority
                sizes="(max-width: 640px) 320px, (max-width: 768px) 360px, (max-width: 1024px) 420px, 460px"
              />
            </div>
          </div>

          {/* Seamless Language Integration */}
          <div 
            className="rounded-[24px] ring-1 ring-black/5 shadow-[0_8px_24px_rgba(0,0,0,0.06)] px-6 sm:px-8 md:px-10 pt-8 flex flex-col justify-between"
            style={{
              background: 'linear-gradient(180deg, rgba(255, 254, 241, 0.8) 0%, rgba(254, 254, 219, 0.8) 50%, rgba(253, 253, 184, 0.8) 100%)'
            }}
          >
            <Typography
              as="h3"
              variant="subheading"
              className="font-semibold mb-4"
            >
              Seamless Language Integration
            </Typography>
            <Typography
              as="p"
              variant="regularVariant"
              className="text-[#3D4C5E] mb-8"
            >
              Supports multilingual learning that enhances engagement, understanding, and accessibility.
            </Typography>
            <Image
              src={imgLanguage}
              alt="Language selector"
              width={960}
              height={720}
              sizes="(max-width: 1024px) 100vw, 680px"
            />
          </div>

          {/* Unified Learning Quality */}
          <div 
            className="rounded-[24px] ring-1 ring-black/5 shadow-[0_8px_24px_rgba(0,0,0,0.06)] px-6 sm:px-8 md:px-10 pt-8 flex flex-col justify-between"
            style={{
              background: 'linear-gradient(180deg, rgba(255, 254, 241, 0.8) 0%, rgba(254, 254, 219, 0.8) 50%, rgba(253, 253, 184, 0.8) 100%)'
            }}
          >
            <Typography
              as="h3"
              variant="subheading"
              className="font-semibold mb-4"
            >
              Unified Learning Quality
            </Typography>
            <Typography
              as="p"
              variant="regularVariant"
              className="text-[#3D4C5E] mb-8"
            >
              Ensure same high-standard learning, maintaining consistent academic excellence.
            </Typography>
            <Image
              src={imgUnified}
              alt="Course preview"
              width={960}
              height={720}
              sizes="(max-width: 1024px) 100vw, 680px"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;
