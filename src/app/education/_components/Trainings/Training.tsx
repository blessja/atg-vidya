import Image, { StaticImageData } from "next/image";
import React from "react";

interface TrainingProps {
  image: StaticImageData;
  title: string;
  description: string;
}
export default function Training({
  image,
  title,
  description,
}: TrainingProps) {
  return (
    <div className="bg-white-light px-4 py-4 pb-10 pt-14 rounded-2xl font-roboto flex flex-col justify-center items-center border border-[#CDDCFA] lg:w-[300px]">
      <Image src={image} alt="training" className="mb-8" />
      <h4 className="text-2xl mb-0.5 lg:text-xl lg:font-bold">{title}</h4>
      <p className="text-sm text-gray-darkest text-center lg:text-[13px]">{description}</p>
    </div>
  );
}
