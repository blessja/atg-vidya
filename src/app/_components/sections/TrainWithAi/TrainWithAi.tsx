"use client";
import Typography from "@/components/Typography/Typography";
import Image from "next/image";
import AiIntroBg from "@/assets/images/home/AiIntro/AiIntroBg.jpg";
import React, { useState } from "react";
import VideoCard from "./_components/VideoCard";
import { useSwipeable } from "react-swipeable";

interface VideoType {
  id: number;
  language: string;
  videoSrc: string;
  thumbnail: string;
}
const videos: VideoType[] = [
  {
    id: 1,
    language: "Java",
    videoSrc: "https://techlearn-website.s3.ap-south-1.amazonaws.com/TECH_VIDEOS/ENGLISH_JAVA.mp4",
    thumbnail: "/TrainWithAi/java.png",
  },
  {
    id: 2,
    language: "Python",
    videoSrc: "https://techlearn-website.s3.ap-south-1.amazonaws.com/TECH_VIDEOS/MARATHI_PY.mp4",
    thumbnail: "/TrainWithAi/Marathi Female.png",
  },
  {
    id: 3,
    language: "ML",
    videoSrc: "https://techlearn-website.s3.ap-south-1.amazonaws.com/TECH_VIDEOS/KANNADA_ML.mp4",
    thumbnail: "/TrainWithAi/KannadaFemale.png",
  },
  {
    id: 4,
    language: "JavaScript",
    videoSrc: "https://techlearn-website.s3.ap-south-1.amazonaws.com/TECH_VIDEOS/MARATHI_JS.mp4",
    thumbnail: "/TrainWithAi/Marathi Male.png",
  },
];

const TrainWithAi = () => {
  const [activeVideo, setActiveVideo] = useState<number>(1);

  const handlers = useSwipeable({
    onSwipedLeft: () => {
      setActiveVideo((prev) => Math.min(prev + 1, videos.length));
    },
    onSwipedRight: () => {
      setActiveVideo((prev) => Math.max(prev - 1, 1));
    },
    trackMouse: false,
  });

  return (
    <section className="relative flex w-full flex-col items-center justify-center overflow-hidden pt-20 pb-20 md:pt-40">
      <Image src={AiIntroBg} alt="ai-intro-bg" className="absolute top-0 z-5 w-screen" />
      {/* content */}
      <div className="md:px-page-padding-x pl-page-padding-x flex w-full max-w-[1500px] flex-col items-center overflow-hidden">
        <div className="pr-page-padding-x z-10 flex flex-col items-start gap-4 md:items-center md:pr-0">
          <Typography
            as="h1"
            variant="heading"
            className="font-helvetica w-full text-left leading-tight font-medium capitalize md:text-center"
          >
             <span className="text-[#1668E4]">AI</span> that trains you for 
            <br className="hidden md:block" />
            what’s next
          </Typography>
          <Typography
            as="p"
            className="font-helvetica text-left leading-normal font-normal text-[#3D4C5E] md:text-center"
          >
           Our AI avatars train you to apply skills in real-world<br className="hidden md:block" />{" "}
           situations, preparing you for your first job. 
          </Typography>
        </div>

        {/* Carousel for mobile, horizontal for desktop */}
        <div className="z-10 mt-8 flex w-full flex-col items-center md:flex-row md:items-start md:gap-4">
          {/* Mobile carousel */}
          <div
            {...handlers}
            className="relative flex w-full flex-col justify-center overflow-hidden md:hidden"
          >
            <div
              className="flex gap-4 transition-transform duration-300 ease-linear"
              style={{
                transform: `translateX(calc(-${(activeVideo - 1) * 89}%))`, // 80% + 4% gap approx
              }}
            >
              {videos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  setActiveVideo={setActiveVideo}
                  activeVideo={activeVideo}
                />
              ))}
            </div>

            {/* Dots */}
            <div className="mt-4 flex justify-center gap-2">
              {videos.map((video) => (
                <button
                  key={video.id}
                  className={`h-3 w-3 rounded-full ${
                    activeVideo === video.id ? "bg-[#FFD140]" : "bg-[#FFD140]"
                  }`}
                  onClick={() => setActiveVideo(video.id)}
                  aria-label={`Go to ${video.language} video`}
                />
              ))}
            </div>
          </div>

          {/* Desktop horizontal cards */}
          <div className="hidden w-full gap-4 md:flex">
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                setActiveVideo={setActiveVideo}
                activeVideo={activeVideo}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainWithAi;
