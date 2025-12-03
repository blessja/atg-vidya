import React from "react";
import CoursesList from "./CoursesList/CoursesList";

export default function Courses() {
  return (
    <section className="px-page-padding-x pt-8 pb-0 mb-20">
      <h1 className="text-fluid-3.5xl font-semibold font-roboto mb-4">
        Here are all the courses we offer!
      </h1>
      <p className="text-sm text-gray-darkest font-roboto mb-9">
      We believe you should be able to learn at your own phase.
      </p>
      <CoursesList variant={2} />
    </section>
  );
}
