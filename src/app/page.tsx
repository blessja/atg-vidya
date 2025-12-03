import Footer from "@/components/Footer/Footer";
import Hero from "./_components/sections/Hero/Hero";
import PersonalizedCourses from "./_components/sections/PersonalizedCourses";
import RealTimeTutoring from "./_components/sections/RealTimeTutoring";
import PersonalizedLearning from "./_components/sections/PersonalizedLearning";
import AiAvatarIntro from "./_components/sections/AiAvatarIntro";
import FAQ from "./_components/sections/FAQ";
import TrainWithAi from "./_components/sections/TrainWithAi/TrainWithAi";
import BaseCourse from "./_components/sections/BaseCourse";
import JourneyWithATG from "./_components/sections/JourneyWithATG";

export default function Home() {
  
  
  return (
    <>
      <main>
        <Hero />
        <TrainWithAi />
        <PersonalizedCourses />
        <BaseCourse />
        <JourneyWithATG />
        <RealTimeTutoring />
        <PersonalizedLearning />
        <AiAvatarIntro />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
