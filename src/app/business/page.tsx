import Footer from "@/components/Footer/Footer";
import Hero from "./_components/sections/Hero/Hero";
import WhyVidya from "./_components/sections/WhyVidya";
import Features from "./_components/sections/Features";
import SmarterCourses from "./_components/sections/SmarterCourses";
import LearningComparison from "./_components/sections/LearningComparison";
import Testimonials from "./_components/sections/Testimonials";
import FAQ from "./_components/sections/FAQ";

export default function Business() {
  return (
    <>
      <main>
        <Hero />
        <WhyVidya />
        <Features />
        <Testimonials />
        <SmarterCourses />
        <LearningComparison />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}