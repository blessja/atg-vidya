import React from "react";
import Typography from "@/components/Typography/Typography";
import Image from "next/image";
import adaptiveImg from "@/assets/images/business/whyVidya/adaptive.png";
import boostImg from "@/assets/images/business/whyVidya/boost.png";
import smartImg from "@/assets/images/business/whyVidya/smart.png";
import bgWhyVidya from "@/assets/images/business/whyVidya/bg-why-vidya.png";

const WhyVidya = () => {
  return (
    <section 
      className="relative w-full bg-[#FEFEF3] py-20 overflow-hidden"
      style={{
        backgroundImage: `url(${bgWhyVidya.src})`,
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >

      <div className="px-page-padding-x mx-auto max-w-[1500px] relative">
        {/* Header */}
        <div className="text-center mb-14 md:mb-16">
          <Typography as="h2" variant="heading" className="mb-4 text-[#1F2937]">
            Why <span className="text-[#1668E4]">Vidya</span> is the smarter choice
          </Typography>
          <Typography
            as="p"
            variant="regularVariant"
            className="text-[#4B5563] max-w-[760px] mx-auto"
          >
            Empowers your team with AI-driven learning that enhances teaching,
            boosts engagement, and drives academic growth.
          </Typography>
        </div>

        {/* Three feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Card 1 */}
          <div 
            className="rounded-[28px] px-6 pt-6 md:px-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] "
            style={{
              background: 'linear-gradient(180deg, rgba(255, 254, 241, 0.8) 0%, rgba(254, 254, 219, 0.8) 50%, rgba(253, 253, 184, 0.8) 100%)'
            }}
          >
            <Typography as="h3" variant="regular" className="font-semibold text-center mb-6 text-[#1F2937]">
              Adaptive learning at scale
            </Typography>
            <Image src={adaptiveImg} alt="Adaptive learning preview" className="h-[500px] rounded-[20px] " priority />
          </div>

          {/* Card 2 */}
          <div 
            className="rounded-[28px] px-6 pt-6 md:px-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
            style={{
              background: 'linear-gradient(180deg, rgba(255, 254, 241, 0.8) 0%, rgba(254, 254, 219, 0.8) 50%, rgba(253, 253, 184, 0.8) 100%)'
            }}
          >
            <Typography as="h3" variant="regular" className="font-semibold text-center mb-6 text-[#1F2937]">
              Boost engagement & interaction
            </Typography>
            <Image src={boostImg} alt="Boost engagement preview" className=" h-[500px] rounded-[20px]" />
          </div>

          {/* Card 3 */}
          <div 
            className="rounded-[28px] px-6 pt-6 md:px-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] "
            style={{
              background: 'linear-gradient(180deg, rgba(255, 254, 241, 0.8) 0%, rgba(254, 254, 219, 0.8) 50%, rgba(253, 253, 184, 0.8) 100%)'
            }}
          >
            <Typography as="h3" variant="regular" className="font-semibold text-center mb-6 text-[#1F2937]">
              Smarter teaching efficiency
            </Typography>
            <Image src={smartImg} alt="Smarter teaching preview" className="w-[600px] h-[500px] rounded-[20px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyVidya;