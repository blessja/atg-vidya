import { Instructor } from "@/types/courseDetail.types";
import InstructorImg from "@/assets/images/course/instructors/instructor-1.png";
import MicrosoftImg from "@/assets/images/course/instructors/microsoft.png";
import SpotifyImg from "@/assets/images/course/instructors/spotify.png";

export const instructorsData: Instructor[] = [
  {
    id: 1,
    image: InstructorImg,
    name: "Ugur Kumcu",
    description:
      "Ugur has been employed by some of the biggest IT companies in the world in Toronto for many years as a software engineer. Additionally, he has been an educator for more than ten years. He is committed to using what he has learned to help you launch a new career as a developer while also equipping you with the essential knowledge and abilities needed to succeed in this amazing field. I've helped hundreds of people become web developers and change their lives. I'm really excited to finally share my expertise with you. I can confidently say that my online courses are without a doubt the most comprehensive ones on the market. React.js Developer earns around $97k annually (source: Payscale, USA.)",
    workedWith: "Zendesk and TrueMania",
    workedWithBrands: [MicrosoftImg, SpotifyImg],
    experience: "10+",
    studentsPlaced: "94%",
  },
];
