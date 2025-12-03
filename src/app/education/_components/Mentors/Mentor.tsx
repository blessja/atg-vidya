import { MentorType } from "@/types/mentor.types";
import Image from "next/image";
import React from "react";

export default function Mentor({ name, image, role }: MentorType) {
  return (
    <div className="w-[192px] h-[272px] rounded-2xl overflow-hidden relative">
      <Image src={image} alt="mentor" className="w-full h-full" />
      <div className="absolute left-1/2 bottom-2 -translate-x-1/2 bg-white w-[150px] rounded-xl flex flex-col justify-center items-center">
        <p className="font-roboto text-primary">{name}</p>
        <p className="text-sm text-gray">{role}</p>
      </div>
    </div>
  );
}
