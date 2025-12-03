"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import mainBg from "@/assets/images/home/JourneyWithATG/JourneyWithATGBg.jpg";
import Typography from "@/components/Typography/Typography";
import JourneyCard from "./_components/JourneyCard";
import chooseCareerImg from "@/assets/images/home/JourneyWithATG/placeholders/Choose Your Career Path-.jpg";
import exploreRoadmapImg from "@/assets/images/home/JourneyWithATG/placeholders/Explore Suggested Roadmap.jpg";
import personalizationQuizImg from "@/assets/images/home/JourneyWithATG/placeholders/Take the Personalization Quiz.jpg";
import buyCourseImg from "@/assets/images/home/JourneyWithATG/placeholders/Buy the Personalized Course.png";

interface JourneyCardType {
  id: number;
  heading: string;
  description: string;
}

const JourneyCards: JourneyCardType[] = [
  {
    id: 1,
    heading: "Choose Your Career Path",
    description:
      "Front-End, Full Stack, AI and Data scientist, Android, Flutter",
  },
  {
    id: 2,
    heading: "Explore Suggested Roadmap",
    description:
      "We recommend base courses from our library for your selected path",
  },
  {
    id: 3,
    heading: "Take the Personalization Quiz",
    description:
      "Tell us your age, interests, language, learning pace, favorite food, etc.",
  },
  {
    id: 4,
    heading: "Buy the Personalized Course",
    description:
      "Tell us your age, interests, language, learning pace, favorite food, etc.",
  },
];

const JourneyImages = [
  chooseCareerImg,
  exploreRoadmapImg,
  personalizationQuizImg,
  buyCourseImg,
];

const STICKY_HEIGHT = 500; // Adjust to match your sticky section height

const JourneyWithATG = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileSectionRef = useRef<HTMLDivElement | null>(null);

  // Desktop scroll logic (unchanged)
  useEffect(() => {
    if (window.innerWidth < 768) return; // skip on mobile
    const handleScroll = () => {
      let closestIndex = 0;
      let closestDistance = Infinity;
      const middleY = window.innerHeight / 2;

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elMiddle = rect.top + rect.height / 2;
        const distance = Math.abs(middleY - elMiddle);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = i;
        }
      });

      setActiveIndex(closestIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile scroll logic for fading cards
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.innerWidth >= 768) return; // skip on desktop

    const handleMobileScroll = () => {
      let closestIndex = 0;
      let closestDistance = Infinity;
      const stickyBottom = STICKY_HEIGHT; // bottom of sticky section
      const offset = -100; // <-- adjust this value for slower activation

      mobileCardRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Use offset to delay activation until card is further under sticky
        const distance = Math.abs(rect.top - (stickyBottom - offset));
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = i;
        }
      });

      setMobileActiveIndex(closestIndex);
    };

    window.addEventListener("scroll", handleMobileScroll, { passive: true });
    handleMobileScroll();
    return () => window.removeEventListener("scroll", handleMobileScroll);
  }, []);

  return (
    <section
      className="relative w-full pb-20 pt-10 md:pt-25 flex items-center justify-center"
      style={{
        background: `url('${mainBg.src}')`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="relative w-full min-h-screen px-page-padding-x max-w-[1500px]">
        {/* Desktop Layout */}
        <Typography
          as="h1"
          variant="heading"
          className="font-helvetica leading-tight text-center capitalize font-medium mt-6 md:block hidden"
        >
          Your Journey with Vidya
        </Typography>
        <Typography
          as="p"
          className="font-helvetica text-[#3D4C5E] leading-snug font-normal
           text-center mb-6 md:block hidden"
        >
          Visual Step-by-Step Flow of our Product.
        </Typography>
        <div className="hidden md:flex w-full mt-8 relative">
          {/* Right Side (sticky content) - Moved to left */}
          <div
            className="mr-16 flex flex-col items-center justify-center 
            overflow-hidden
            rounded-xl sticky top-10 w-[412px] h-[917px]"
          >
            <img
              src={JourneyImages[activeIndex ?? 0].src}
              alt={JourneyCards[activeIndex ?? 0].heading}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* Left Side (cards with active opacity) - Moved to right */}
          <div className="w-[55%] flex flex-col gap-12 lg:px-8 mt-60 mb-60 xl:mb-100 xl:mt-80">
            {JourneyCards.map((card, i) => (
              <motion.div
                key={card.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                animate={{ opacity: activeIndex === i ? 1 : 0.2 }}
                transition={{ duration: 0.4 }}
                className="text-right"
              >
                <JourneyCard card={card} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden py-20" ref={mobileSectionRef}>
          {/* Sticky Top Section */}
          <div
            className="sticky top-10 z-20 flex flex-col items-center justify-center "
            style={{
              background: `url('${mainBg.src}')`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundAttachment: "fixed",
              height: STICKY_HEIGHT,
              minHeight: STICKY_HEIGHT,
            }}
          >
            <Typography
              as="h1"
              variant="heading"
              className="font-helvetica leading-tight text-center capitalize font-medium"
            >
              Your Journey with Vidya
            </Typography>
            <Typography
              as="p"
              className="font-helvetica text-[#3D4C5E] leading-snug font-normal text-center
              mb-4
              "
            >
              Visual Step-by-Step Flow of our Product.
            </Typography>

            <div className="flex overflow-hidden justify-center items-center bg-transparent mt-8 mb-2">
              <img
                src={JourneyImages[mobileActiveIndex].src}
                alt={JourneyCards[mobileActiveIndex].heading}
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
          </div>

          {/* Cards */}
          <div className="relative flex flex-col gap-6 px-2 mt-8 pt-20">
            {JourneyCards.map((card, i) => (
              <motion.div
                key={card.id}
                ref={(el) => {
                  mobileCardRefs.current[i] = el;
                }}
                initial={false}
                animate={{
                  opacity:
                    i < mobileActiveIndex
                      ? 0
                      : i === mobileActiveIndex
                      ? 1
                      : 0.5,
                  scale: i === mobileActiveIndex ? 1 : 0.98,
                  y: i < mobileActiveIndex ? -30 : 0,
                }}
                transition={{ duration: 0.3 }}
                style={{
                  pointerEvents: i === mobileActiveIndex ? "auto" : "none",
                  transition: "opacity 0.3s, transform 0.3s",
                }}
                className="transition-all"
              >
                <div className="bg-[#fff]/80 rounded-xl px-5 py-6 shadow-sm">
                  <Typography
                    as="h5"
                    variant="subheading"
                    className="font-helvetica font-medium mb-2"
                  >
                    {card.heading}
                  </Typography>
                  <Typography
                    as="p"
                    className="font-helvetica font-normal text-[#3D4C5E]"
                  >
                    {card.description}
                  </Typography>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyWithATG;
