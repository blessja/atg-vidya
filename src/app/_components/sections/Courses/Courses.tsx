import React from "react";
import Typography from "@/components/Typography/Typography";
import CoursesList from "./CoursesList/CoursesList";

export default function Courses() {
  return (
    <div className="px-page-padding-x py-12 bg-white-ligh lg:pt-18 lg:bg-white">
      <section className="mb-7 lg:flex lg:flex-col lg:items-center lg:mb-[53px]">
        <Typography
          className="font-bold text-fluid-2xl mb-4 lg:text-center"
          as="h1"
        >
          Growth-specific courses we offer
        </Typography>
        <Typography className="text-sm font-light mb-4 leading-6 lg:text-center lg:max-w-[854px] lg:text-gray-darkest lg:text-base">
          We offer free courses for beginners, Internship oriented certificate
          courses for learners and masterclasses from top professionals and
          universities for advanced skill seekers.
        </Typography>
        {/* <Link href={"/"}>
          <Button className="py-3 px-6 font-bold">Get started</Button>
        </Link> */}
      </section>

      <section className="">
        <CoursesList />
      </section>
    </div>
  );
}
