import React from "react";
import ExploreCourse from "./ExploreCourse";
import ExpCouuseImg1 from "@/assets/images/education/explore-course1.png";
import ExpCouuseImg1Bg from "@/assets/images/education/explore-course1bg.svg";
import ExpCouuseImg2 from "@/assets/images/education/explore-course2.png";
import ExpCouuseImg2Bg from "@/assets/images/education/explore-course2bg.svg";

const exploreCourseData1 = {
  title: "Certification courses",
  list: [
    "Best for starters looking to learn.",
    "Certified courses.",
    "On-demand videos.",
    "Available on app for offline download.",
    "Assessments.",
  ],
  image: ExpCouuseImg1,
  imageBg: ExpCouuseImg1Bg,
  price: 499,
  comingSoon: false,
};

const exploreCourseData2 = {
  title: "Skill Seekers courses",
  list: [
    "Everything in Certificate Courses.",
    "Weekly doubt session meetings with certified instructors.",
    "Internship guarantee i.e. 100% cash back.",
  ],
  image: ExpCouuseImg2,
  imageBg: ExpCouuseImg2Bg,
  price: 10000,
  comingSoon: false,
};

export default function ExploreCourses() {
  return (
    <section className="px-page-padding-x py-8 lg:pt-30">
      <h1 className="text-fluid-3.5xl font-semibold font-roboto mb-4">
        We’ve got a course for everyone.
      </h1>
      <p className="text-sm text-gray-darkest font-roboto mb-9 lg:mb-16">
        We believe you should be able to learn at your
      </p>
      <div className="flex flex-col gap-4 lg:flex-row">
        <ExploreCourse {...exploreCourseData1} key={1} />
        <ExploreCourse {...exploreCourseData2} key={2} />
      </div>
    </section>
  );
}
