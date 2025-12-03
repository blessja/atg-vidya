import Typography from "@/components/Typography/Typography";
import React from "react";
import mainBg from "@/assets/images/home/AiAvatarIntro/AiAvatarIntroBg.jpg";
import avatar1 from "@/assets/images/home/AiAvatarIntro/AiAvatars/Gujrati Female.png";
import avatar2 from "@/assets/images/home/AiAvatarIntro/AiAvatars/Gujrati Male.png";
import avatar3 from "@/assets/images/home/AiAvatarIntro/AiAvatars/Punjabi Female.png";
import avatar4 from "@/assets/images/home/AiAvatarIntro/AiAvatars/Punjabi Male.png";
import avatar5 from "@/assets/images/home/AiAvatarIntro/AiAvatars/Marathi Female.png";
import avatar6 from "@/assets/images/home/AiAvatarIntro/AiAvatars/Marathi Male.png";
import avatar7 from "@/assets/images/home/AiAvatarIntro/AiAvatars/Kannada Female.png";
import avatar8 from "@/assets/images/home/AiAvatarIntro/AiAvatars/Kannada Male.png";

import { StaticImageData } from "next/image";
import Slider from "./_components/Slider";

const firstSlidImages: StaticImageData[] = [
  avatar1,
  avatar3,
  avatar5,
  avatar7,
];
const secondSlidImages: StaticImageData[] = [
  avatar2,
  avatar4,
  avatar6,
  avatar8,
];

const AiAvatarIntro = () => {
  return (
    <section
      className="relative min-h-[100vh] w-full 
       pb-20 pt-25
    overflow-hidden
     flex flex-col items-center"
      style={{
        background: `url('${mainBg.src}')`,
        backgroundSize:'cover',
        backgroundRepeat:'no-repeat'
      }}
    >
      <div className="flex flex-col items-center gap-2 z-10 mb-6">
        <Typography
          as="h1"
          variant="heading"
          className="font-helvetica leading-tight text-center capitalize font-medium"
        >
          Meet Our AI-Powered <br className="block md:hidden" />Avatars
        </Typography>
        <Typography
          as="p"
          className="font-helvetica text-[#3D4C5E] leading-snug font-normal text-center w-[80%] md:w-[50%]"
        >
          Our AI avatars speak in your preferred language — Hindi, Punjabi,
          Tamil, Telugu, or English — with natural voice and tone.
        </Typography>
      </div>
      <div className="w-full flex flex-col gap-20 mt-5 md:mt-0">
        <Slider images={firstSlidImages} direction={false} />
        <Slider images={secondSlidImages} direction={true} />
      </div>
    </section>
  );
};

export default AiAvatarIntro;
