"use client";
import Image, { StaticImageData } from "next/image";
import React from "react";

interface PropType {
  images: StaticImageData[];
  direction: boolean; // true = left to right, false = right to left
  speed?: number; // seconds for one full loop
}

const Slider = ({ images, direction, speed = 10 }: PropType) => {
  // repeat enough times so it looks continuous
  const repeatedImages = [...images, ...images, ...images];

  return (
    <div className="w-full overflow-hidden">
      <div
        className="flex gap-6 md:gap-14 items-center animate-scroll"
        style={{
          animationDirection: direction ? "reverse" : "normal",
          animationDuration: `${speed}s`,
        }}
      >
        {repeatedImages.map((image, idx) => (
          <Image
            src={image}
            alt={`slide-img-${idx}`}
            key={idx}
            quality={100}
            className="rounded-[30px] md:rounded-[40px] flex-shrink-0 
                       w-[210px] sm:w-[220px] md:w-[260px] lg:w-[314px] 2xl:w-[380px]
                       h-[250px] sm:h-[280px] md:h-[320px] lg:h-[350px]
                       object-cover cursor-pointer"
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%); /* move by 1/3 since we tripled */
          }
        }
        .animate-scroll {
          animation-name: scroll;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};

export default Slider;
