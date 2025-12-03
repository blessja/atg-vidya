import Footer from "@/components/Footer/Footer";
import React from "react";
import Hero from "./_components/Hero";
import ExploreCourse from "./_components/ExploreCourses/ExploreCourses";
import Trainings from "./_components/Trainings/Trainings";
import Mentors from "./_components/Mentors/Mentors";
import Courses from "./_components/Courses/Courses";

export default function Education() {
  return (
    <>
      <main className="pt-nav-height pb-10">
        <Hero />
        <ExploreCourse />
        <Trainings />
        <Mentors />
        <Courses />
      </main>
      <Footer />
    </>
  );
}
