import Typography from "@/components/Typography/Typography";
import Image, { StaticImageData } from "next/image";
import React from "react";

interface FeatureCardType {
  id: number;
  heading: string;
  description: string;
  image: StaticImageData;
}
interface PropType {
  card: FeatureCardType;
}

const FeatureCard = ({ card }: PropType) => {
  return (
    <div className="flex flex-col items-center justify-between w-full md:gap-2 md:w-[45%] lg:w-[30%]">
      <div
        className="flex flex-col 
      md:gap-4 items-center text-center  h-fit md:h-[140px] max-w-[310px]"
      >
        <h4 className="text-[20px] lg:text-[24px] font-helvetica font-semibold capitalize ">
          {card.heading}
        </h4>
        <Typography
          as="p"
          variant="regularVariant"
          className="text-[#3D4C5E] font-helvetica text-center w-[70%] md:w-full"
        >
          {card.description}
        </Typography>
      </div>
      <div className="relative w-78 md:h-[400.94px] aspect-[3/4] md:mt-6 md:w-full">
        <Image
          src={card.image}
          alt="card-img"
          fill
          quality={100}
          className="object-contain md:mix-blend-multiply"
        />
      </div>
    </div>
  );
};

export default FeatureCard;
