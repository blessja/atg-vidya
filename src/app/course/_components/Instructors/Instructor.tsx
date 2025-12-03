import { Instructor as InstructorType } from "@/types/courseDetail.types";
import React from "react";
import Image from "next/image";
import StarIcon from "@/assets/icons/course/star.svg";

export default function Instructor({
  name,
  description,
  image,
  workedWith,
  experience,
  studentsPlaced,
  workedWithBrands,
}: InstructorType) {
  return (
    <div className="bg-white rounded-xl p-6 flex flex-col gap-4  border border-[#CED4DA] relative">
      {/* Header */}
      <div className="flex items-center gap-4 flex-col lg:items-start lg:pt-9">
        <Image
          src={image}
          alt={name}
          width={72}
          height={72}
          className="rounded-full object-cover w-[92px] lg:w-[92px] h-[92px] absolute left-6 top-[-50px]"
        />
        <div className="flex items-center gap-1 flex-col lg:items-start">
          <h2 className="text-xl font-semibold">{name}</h2>
          <p className="text-sm text-gray">Worked with {workedWith}</p>
          <p className="text-sm text-gray hidden lg:block">
            Educator for {experience} years
          </p>
          <p className="text-sm text-gray hidden lg:block">
            Students placed {studentsPlaced}
          </p>
          <div className="flex text-yellow-500 mt-1">
            {[...Array(5)].map((_, i) => (
              <Image src={StarIcon} alt="StarIcon" key={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm leading-[22px] font-roboto mb-2">{description}</p>

      {/* Footer */}
      <div>
        <p className="text-sm font-semibold font-roboto mb-4 text-center">
          Worked with these top companies:
        </p>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          {workedWithBrands.map((brand, id) => {
            return <Image src={brand} key={id} alt="brand" className="flex- w-full max-w-[127px] object-contain" />;
          })}
        </div>
      </div>
    </div>
  );
}
