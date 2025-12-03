"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { HiOutlineSpeakerWave, HiOutlineSpeakerXMark } from "react-icons/hi2";

interface VideoType {
  id: number;
  language: string;
  videoSrc: string;
  thumbnail: string; // can be StaticImageData or string
}
interface PropType {
  video: VideoType;
  activeVideo: number;
  setActiveVideo: React.Dispatch<React.SetStateAction<number>>;
}

const VideoCard = ({ video, activeVideo, setActiveVideo }: PropType) => {
  const [mute, setMute] = useState<boolean>(true);
  const [paused, setPaused] = useState<boolean>(true);
  const isActive = activeVideo === video.id;
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // 👇 IntersectionObserver logic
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

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (isActive) {
      vid.muted = true; // ✅ ensure autoplay works on mobile
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setPaused(false))
          .catch((err) => {
            console.log("Autoplay prevented:", err);
          });
      }
    } else {
      vid.pause();
      setMute(true);
      vid.currentTime = 0;
      setPaused(true);
    }
  }, [isActive]);

  return (
    <div
      className={`${
        isActive ? "min-w-[86%] md:min-w-[40%]" : "min-w-[86%] md:min-w-[20%]"
      } relative cursor-pointer overflow-hidden rounded-[16px] transition-all duration-500 ease-linear lg:h-[75vh]`}
      ref={sectionRef}
      onClick={() => {
        if (videoRef && videoRef.current) videoRef.current.currentTime = 0;
        setMute(false);
      }}
      onMouseEnter={() => {
        setActiveVideo(video.id);
      }}
      onMouseLeave={() => {
        setActiveVideo(1);
        if (videoRef.current && activeVideo !== 1) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
          setPaused(true);
        }
      }}
    >
      {/* Always render video */}
      <video
        ref={videoRef}
        src={video.videoSrc}
        muted={mute}
        autoPlay={isActive}
        loop
        playsInline
        className="h-full w-full rounded-[16px] object-cover"
        poster={video.thumbnail}
      />

      {/* Thumbnail overlay when paused */}
      {paused && (
        <Image
          src={video.thumbnail}
          alt={video.language}
          quality={100}
          fill
          className="absolute inset-0 rounded-[16px] object-cover"
        />
      )}

      {/* mute/unmute button */}
      {isActive &&
        !paused && // only show when video is playing
        (mute ? (
          <span
            className="absolute top-2 right-2 cursor-pointer rounded-full bg-white px-2 py-2"
            onClick={(e) => {
              e.stopPropagation();
              if (videoRef && videoRef.current) videoRef.current.currentTime = 0;
              setMute(false);
            }}
          >
            <HiOutlineSpeakerXMark size={20} color="black" />
          </span>
        ) : (
          <span
            className="absolute top-2 right-2 cursor-pointer rounded-full bg-white px-2 py-2"
            onClick={(e) => {
              e.stopPropagation();
              setMute(true);
            }}
          >
            <HiOutlineSpeakerWave size={20} color="black" />
          </span>
        ))}

      {/* language tag */}
      <span 
        className="font-helvetica absolute bottom-4 left-4 rounded-md px-4 py-1 text-base font-semibold tracking-wide text-white md:text-[24px] xl:text-[32px]"
        style={{
          backgroundColor: ['SQL', 'Python', 'ML', 'Java', 'JavaScript'].includes(video.language) ? '#FFECB2' : 'rgba(102, 102, 102, 0.7)',
          color: ['SQL', 'Python', 'ML', 'Java', 'JavaScript'].includes(video.language) ? 'black' : 'white'
        }}
      >
        {video.language}
      </span>
    </div>
  );
};

export default VideoCard;
