"use client";
import React from "react";
import { useGetHomepage } from "@/api/courses/courses";
import Course from "@/components/Course/CourseV2";
import { CourseType } from "@/types/course.types";

interface CoursesProps {
  variant?: number;
}
export default function CoursesList({variant}:CoursesProps) {
  const { courses } = useGetHomepage();

  return (
    <div className="flex items-center justify-start flex-col gap-3 lg:flex-row lg:justify-center lg:gap-6">
      {courses
        ?.map((course: CourseType) => (
          <Course key={course.id} {...course} variant={variant} />
        ))}
    </div>
  );
}
