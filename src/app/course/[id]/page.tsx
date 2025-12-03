import Image from "next/image";
import React from "react";
import { Course } from "@/types/courseDetail.types";
import Typography from "@/components/Typography/Typography";

import BeginnerIcon from "@/assets/icons/course/beginner.svg";
import ResourceIcon from "@/assets/icons/course/resource.svg";
import TimerIcon from "@/assets/icons/course/timer.svg";
import LearnersIcon from "@/assets/icons/course/learners.svg";
import { convertTime } from "@/utils/utils";
import ChaptersAccordion from "../_components/ChaptersAccordion";
import Faqs from "../_components/Faqs/Faqs";
import PriceContainer from "../_components/priceContainer";
import Certificate from "@/assets/icons/course/certificate.svg";
import CourseTitle from "../_components/courseTitle";
import Button from "@/components/Button/Button";
import Link from "next/link";
import EnrollButton from "../_components/enrollButton";
// import Instructors from "../_components/Instructors/Instructors";

interface CoursePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: CoursePageProps) {
  const { id } = await params;
  const res = await fetch(`${process.env.API_URL2}/courses/${id}`, {
    cache: "no-store",
  });

  const response = await res.json();
  const course: Course = response.data;

  return {
    title: course.title,
    description: course.description,
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { id } = await params;
  const res = await fetch(`${process.env.API_URL2}/courses/${id}`, {
    cache: "no-store",
  });
  const response = await res.json();
  const course: Course = response.data;

  if (!course) return <></>;
  return (
    <main className="pt-nav-height pb-10">
      <div className="mb-2">
        <Image
          src={course.presigned_image_url}
          alt="course_image"
          className="w-full h-[203px] object-cover lg:h-[360px]"
          width={100}
          height={126}
        />
      </div>

      <div className="px-page-padding-x lg:pr-[172px] hidden lg:flex justify-between items-center">
        <div className="flex gap-9">
          <Link href={"#overview"} className="hover:underline">
            Overview
          </Link>
          <Link href={"#overview"} className="hover:underline">
            About
          </Link>
          {/* <Link href={"#instructors"} className="hover:underline">
            Instructors
          </Link> */}
          <Link href={"#curriculum"} className="hover:underline">
            Curriculum
          </Link>
        </div>
        <PriceContainer price={course.price} className="" />
      </div>

      <div className="px-page-padding-x lg:flex lg:gap-14 lg:pt-10 lg:pr-[172px]">
        {/* section left */}
        <section className="mb-10 lg:w-[280px]">
          <CourseTitle
            title={course.title}
            created_at={course.created_at}
            className="lg:hidden"
          />

          <div className="">
            <Typography
              className="font-bold hidden font-roboto lg:block mb-3"
              as="h3"
            >
              Course info
            </Typography>
            <div className="hidden lg:block h-[1px] bg-[#EBEDF0] mb-5"></div>
            <div className="flex flex-col gap-2 lg:gap-3 lg:mb-8">
              <div className="flex items-center gap-3">
                <Image
                  src={BeginnerIcon}
                  alt="course_stage"
                  className="lg:w-12"
                />
                <Typography
                  variant="small"
                  className="font-bold font-roboto"
                  as="p"
                >
                  Beginner
                </Typography>
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src={ResourceIcon}
                  alt="course_stage"
                  className="lg:w-12"
                />
                <Typography
                  variant="small"
                  className="font-bold font-roboto"
                  as="p"
                >
                  {course?.total_resources} Resources
                </Typography>
              </div>
              <div className="flex items-center gap-3">
                <Image src={TimerIcon} alt="course_stage" className="lg:w-12" />
                <Typography
                  variant="small"
                  className="font-bold font-roboto"
                  as="p"
                >
                  {convertTime(course?.total_duration)}
                </Typography>
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src={LearnersIcon}
                  alt="course_stage"
                  className="lg:w-12"
                />
                <Typography
                  variant="small"
                  className="font-bold font-roboto"
                  as="p"
                >
                  {course.total_learners} Learners
                </Typography>
              </div>
            </div>
            <div className="hidden lg:block">
              <EnrollButton />
              <Link href={"#curriculum"}>
                <Button
                  className="px-4 py-2.5 font-roboto text-sm w-full"
                  variant="secondary"
                >
                  View curriculum
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* section right */}
        <section className="flex-1" id="overview">
          <CourseTitle
            title={course.title}
            created_at={course.created_at}
            className="hidden lg:block"
          />
          <Typography className="font-bold mb-3" as="h3">
            COURSE OVERVIEW
          </Typography>
          <Typography variant="small" className="leading-6 mb-8 lg:mb-20">
            {course?.description}
          </Typography>

          <div className="mb-10 block flex-col xl:flex xl:flex-row-reverse justify-end lg:items-center gap-3 lg:mb-20">
            <div className="lg:flex-1 lg:max-w-[430px]">
              <Typography
                className="font-bold mb-2 text-fluid-base lg:mb-3"
                as="h3"
              >
                Industry Recognized Photography Certificate
              </Typography>
              <Typography
                variant="small"
                className="leading-6 mb-3 lg:text-base"
              >
                Every year, Vidya facilitates hiring for over 1,000 businesses. A
                certificate from Vidya is therefore accepted worldwide.
              </Typography>
            </div>

            <Image
              src={Certificate}
              alt="certificate"
              className="w-full h-[252px] max-w-[430px] flex-1 lg:h-[330px]"
            />
          </div>
          {/* 
          <div id="instructors">
            <Typography
              className="font-bold mb-16 text-fluid-base lg:mb-16"
              as="h3"
            >
              Meet your Instructor
            </Typography>
            <Instructors />
          </div> */}

          <div id="curriculum">
            <Typography className="font-bold mb-4 text-fluid-base" as="h3">
              What will you learn?
            </Typography>

            <ChaptersAccordion chapters={course.chapters} />
          </div>

          <div>
            <Typography className="font-bold mb-4" as="h3">
              Frequently asked questions
            </Typography>

            <Faqs />
          </div>
        </section>
      </div>

      <PriceContainer
        price={course.price}
        className="fixed bottom-0 left-0 right-0 z-10 lg:hidden"
      />
    </main>
  );
}
