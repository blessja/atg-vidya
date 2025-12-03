import Button from "@/components/Button/Button";
import Image, { StaticImageData } from "next/image";
import React from "react";

interface ExploreCourseProps {
  image: StaticImageData;
  imageBg: StaticImageData;
  title: string;
  price: number;
  comingSoon: boolean;
  list: string[];
}
export default function ExploreCourse({
  image,
  title,
  imageBg,
  price,
  // comingSoon,
  list,
}: ExploreCourseProps) {
  return (
    <div className="bg-white-light px-4 py-4 rounded-2xl pb-0 lg:flex-1 lg:flex justify-between lg:pr-0 overflow-hidden">
      <div className="mb-[51px] lg:mb-0 lg:flex lg:flex-col">
        <h3 className="text-xl mb-3 lg:font-bold">{title}</h3>
        <ul className="mb-[47px] pl-4 list-disc lg:max-w-[261px]">
          {list.map((item: string, idx) => (
            <li className="text-gray-darkest text-sm mb-1" key={idx}> {item} </li>
          ))}
        </ul>
        <h2 className="text-[49px] mb-2 lg:mt-auto">₹ {price}</h2>
        <Button
          className="w-full py-3 font-roboto font-medium text-sm lg:w-[300px] lg:mb-4"
          variant="secondary"
        >
          Explore courses
        </Button>
      </div>

      <div className="flex justify-end relative z-10 overflow-hidden">
        <Image src={image} alt="exp_course" className="h-full object-cover" />
        <Image src={imageBg} alt="exp_course" className="absolute right-0 top-0 -z-10 h-full object-cover" />
      </div>
    </div>
  );
}
