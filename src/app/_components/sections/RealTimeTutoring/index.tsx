import Typography from "@/components/Typography/Typography";
import React from "react";
import card1 from "@/assets/images/home/RealTimeTutoring/card1.png";
import card2 from "@/assets/images/home/RealTimeTutoring/card2.jpg";
import { StaticImageData } from "next/image";
import Card from "./_components/Card";

interface CardType {
  id: number;
  image: StaticImageData;
  lists: string[];
}
const cards: CardType[] = [
  {
    id: 1,
    image: card1,
    lists: [
      "AI tutor speaks naturally in the language you are most comfortable with.",
      "The tutor appears in attire and style that reflect your culture and region",
    ],
  },
  {
    id: 2,
    image: card2,
    lists: [
      "Follow along easily with synced captions as the tutor speaks.",
      "Real-time voice and text interactions in your cultural context make learning personal and engaging.",
    ],
  },
];

const RealTimeTutoring = () => {
  return (
    <section
      className="relative w-full 
       py-10
    overflow-hidden
     flex flex-col items-center justify-center"
    >
      <div
        className="relative min-h-[100vh] w-full 
      md:px-page-padding-x
      
    overflow-hidden
     flex flex-col items-center"
      >
        <div className="flex flex-col items-start md:items-center gap-2 z-10 mb-6
        px-page-padding-x md:px-0
        ">
          <Typography
            as="h1"
            variant="heading"
            className="font-helvetica leading-tight text-left md:text-center capitalize font-medium"
          >
            Real-Time AI Tutoring {" "}
          </Typography>
          <Typography
            as="p"
            className="font-helvetica text-[#3D4C5E] 
            w-[80%] md:w-full
            leading-snug font-normal text-left md:text-center"
          >
            Culturally adaptive tutors to make you feel at home while <br className="hidden lg:block"/>{" "}
            learning
          </Typography>
        </div>

        <div className="flex flex-col gap-10 w-full items-center md:flex-row md:justify-between md:items-start">
          {cards.map((card) => (
            <Card card={card} key={card.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RealTimeTutoring;
