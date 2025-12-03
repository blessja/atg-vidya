"use client";
import React, { useEffect, useRef, useState } from "react";
import Bg from "@/assets/images/home/heroSectionBg.jpg";
import Button from "@/components/Button/Button";
import { HiOutlineSpeakerWave, HiOutlineSpeakerXMark } from "react-icons/hi2";
import { useDispatch } from "react-redux";
import { openModal } from "@/store/slices/modal";
import ChromaVideo from "./component/ChromaVideo";
import dynamic from 'next/dynamic';

const Navbar = dynamic(() => import('@/components/Navbar/Navbar'), {
  ssr: false,
});

const videoUrl = "https://techlearn-website.s3.ap-south-1.amazonaws.com/WELCOME_NARRATION/ENGLISH+FEMALE.mp4";

const Hero = () => {
  const [mute, setMute] = useState<boolean>(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  const dispatch = useDispatch();

  //  IntersectionObserver logic
  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // if section is NOT visible && mute is false → setMute(true)
          if (!entry.isIntersecting && mute === false) {
            setMute(true);
          }
        });
      },
      { threshold: 0.1 } // adjust sensitivity (10% visibility)
    );

    observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [mute]);

  const handleOpen = () => {
    const userAgent = typeof window !== "undefined" ? navigator.userAgent || navigator.vendor : "";
    if (/android/i.test(userAgent)) {
      window.open(process.env.NEXT_PUBLIC_PLAY_STORE_APP, "_blank");
    } else if (/iPad|iPhone|iPod/.test(userAgent)) {
      window.open(process.env.NEXT_PUBLIC_APP_STORE_APP, "_blank");
    } else {
      // Desktop or unknown
      dispatch(openModal());
    }
  };

  return (
    <>
      <Navbar />
      <section
        ref={sectionRef}
        className="flex w-full items-center justify-center"
        style={{
          background: `url('${Bg.src}')`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
      <div className="px-page-padding-x flex min-h-[100vh] w-full max-w-[1500px] flex-col items-center justify-start pt-10 pb-20 md:flex-row md:items-center md:justify-between md:pt-0 md:pb-0">
        {/* content */}
        <div className="mt-8 flex w-full flex-col items-center gap-4 text-center md:flex md:w-[40%] md:flex-col md:items-start md:gap-4 md:text-left">
          <h1 className="font-helvetica mt-7 text-[32px] leading-snug font-bold md:text-[clamp(20px,4vw,80px)] md:xl:text-[72px]">
            Personalized <br /> Courses
          </h1>
          <p className="font-helvetica mt-2 text-[16px] leading-snug font-normal text-[#3D4C5E] md:mt-0 md:text-[clamp(16px,1.1vw,18px)] lg:text-[20px]">
            Meet your AI Learning Partner, Courses tailored to your <b>Career</b>, <b>Language</b>, <b>Interests</b>, and <b>Learning Style</b>
          </p>
          <Button
            onClick={handleOpen}
            className="mt-6 w-full max-w-[280px] px-10 py-4 text-base font-medium md:w-auto"
          >
            Download the app
          </Button>
          <p className="mt-32 text-[20px] font-bold leading-7 text-[#3D4C5E] font-helvetica">
            5+ Languages Supported in Natural AI voice
          </p>
        </div>

        {/* video part */}
        <div className="relative mt-8 flex w-full flex-col items-center md:mt-0 md:h-[75vh] md:w-[60%] md:pr-10">
          <div className="flex w-full justify-center mb-4">
            {/* Meet your AI guide - Centered above video */}
            <div className="relative">
              <div className="relative bg-[#FFF4CB] text-[#2D3748] rounded-full px-6 py-3 text-sm font-medium shadow-md pr-4">
                Meet your AI guide
              </div>
              <button
                onClick={() => setMute(!mute)}
                className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFD140] text-[#2D3748] hover:bg-[#E6B800] transition-colors shadow-md z-10"
                aria-label={mute ? "Unmute" : "Mute"}
              >
                {mute ? (
                  <HiOutlineSpeakerXMark className="h-5 w-5" />
                ) : (
                  <HiOutlineSpeakerWave className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
          
          {/* Video container */}
          <div className="relative w-full max-w-[500px] md:max-w-[800px]">
            {/* Learn SQL in Marathi */}
            <div className="absolute top-16 left-0">
              <div className="bg-[#FFF4CB] text-[#2D3748] rounded-full px-6 py-3 text-sm font-medium shadow-md">
                Learn SQL in Marathi
              </div>
            </div>
            
            {/* Learn to code in Rajasthan */}
            <div className="absolute top-6 right-0">
              <div className="bg-[#FFF4CB] text-[#2D3748] rounded-full px-6 py-3 text-sm font-medium shadow-md">
                Learn to code in Rajasthan
              </div>
            </div>
            <ChromaVideo src={videoUrl} muted={mute} />
          </div>
        </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
