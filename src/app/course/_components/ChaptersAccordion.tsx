"use client";

import React, { useState } from "react";
import { Chapter } from "@/types/courseDetail.types";
import ChevronDown from "@/assets/icons/course/chevron-right.svg";
import VideoIcon from "@/assets/icons/course/video.svg";
import LockIcon from "@/assets/icons/course/lock.svg";
import ReadIcon from "@/assets/icons/course/read.svg";
import EllipseIcon from "@/assets/icons/course/ellipse.svg";
import Image from "next/image";
import Typography from "@/components/Typography/Typography";
import { formatTime } from "@/utils/utils";
import { useDispatch } from "react-redux";
import { openModal } from "@/store/slices/modal";

interface ChaptersAccordionProps {
  chapters: Chapter[];
}

export default function ChaptersAccordion({
  chapters,
}: ChaptersAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const dispatch = useDispatch();

  const handleOpen = () => {
    const userAgent =
      typeof window !== "undefined"
        ? navigator.userAgent || navigator.vendor
        : "";
    if (/android/i.test(userAgent)) {
      window.open(process.env.NEXT_PUBLIC_PLAY_STORE_APP, "_blank");
    } else if (/iPad|iPhone|iPod/.test(userAgent)) {
      window.open(process.env.NEXT_PUBLIC_APP_STORE_APP, "_blank");
    } else {
      dispatch(openModal());
    }
  };

  return (
    <div className="mb-9">
      {chapters.map((chapter, index) => (
        <div key={chapter.id} className="rounded-xl">
          <button
            onClick={() => toggleAccordion(index)}
            className="w-full py-2.5 flex items-center gap-5 text-left"
          >
            <Image
              src={ChevronDown}
              className={`h-5 w-5 transition-transform duration-300 ${
                openIndex === index ? "rotate-90" : ""
              }`}
              alt="chevron_down"
            />
            <Typography className="font-roboto font-bold">
              {chapter.title}
            </Typography>
          </button>

          <div
            className={`transition-all duration-300 overflow-hidden ${
              openIndex === index
                ? "max-h-[500px] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="pb-4 space-y-2 pt-2 border-t border-[#EBEDF0]">
              {chapter.topics.map((topic) => (
                <div
                  key={topic.id}
                  className="flex items-center gap-3 rounded-sm bg-gray-50 py-2 cursor-pointer hover:bg-black/5 transition"
                  onClick={handleOpen}
                >
                  <Image
                    src={
                      topic.content_type === "video"
                        ? VideoIcon
                        : topic.content_type === "text"
                        ? ReadIcon
                        : LockIcon
                    }
                    alt="topic_status"
                  />
                  <div className="flex-1">
                    <Typography className="font-roboto mb-1">
                      {topic.title}
                    </Typography>
                    <div className="flex gap-1.5 items-center">
                      <Typography
                        variant="xs"
                        className="font-roboto text-gray-darkest capitalize"
                      >
                        {topic.content_type}
                      </Typography>

                      <Image src={EllipseIcon} alt="ellipse" />

                      <Typography
                        variant="xs"
                        className="font-roboto text-gray-darkest"
                      >
                        {formatTime(topic.video_duration)}
                      </Typography>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
