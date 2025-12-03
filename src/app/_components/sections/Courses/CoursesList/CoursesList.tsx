"use client";
import React from "react";
import { useGetHomepage } from "@/api/courses/courses";
import Course from "@/components/Course/Course";
import { CourseType } from "@/types/course.types";
import Arrow from "@/assets/icons/home/chevron-right.svg";
import Image from "next/image";
import Button from "@/components/Button/Button";
interface CoursesProps {
  variant?: number;
}
export default function CoursesList({ variant }: CoursesProps) {
  const { courses, incrementPage, reachedEnd } = useGetHomepage();

  return (
    <>
      <div className="flex items-center justify-start flex-col gap-3 md:flex-row md:justify-center md:flex-wrap md:gap-6">
        {courses?.map((course: CourseType) => (
          <Course key={course.id} {...course} variant={variant} />
        ))}
      </div>
      {!reachedEnd && (
        <div className="flex justify-center mt-9">
          <Button
            variant="secondary"
            className="border border-[#CED4DA] rounded-2xl flex items-center gap-1 opacity-50 py-1 px-3 bg-white text-black"
            onClick={incrementPage}
          >
            View All <Image src={Arrow} alt="arrow_right" />
          </Button>
        </div>
      )}
    </>
  );
}
