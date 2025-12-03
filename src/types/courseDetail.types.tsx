import { StaticImageData } from "next/image";

export interface Topic {
  id: number;
  title: string;
  content_type: string;
  sequence_number: number;
  video_duration: number;
  is_locked: boolean;
  completed: boolean;
}

export interface Chapter {
  id: number;
  title: string;
  sequence_number: number;
  topics_count: number;
  topics: Topic[];
}

export interface Tag {
  id: number;
  title: string;
  description: string;
  is_technology: boolean;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  stack_id: number;
  stack_name: string;
  price: number;
  instructor_id: number;
  instructor_name: string;
  image_url: string;
  presigned_image_url: string;
  difficulty_level: string;
  target_audience: string;
  created_at: string; // could also use `Date` if you parse it
  total_learners: number;
  total_duration: number;
  total_resources: number;
  primary_tech: string | null;
  tech_description: string | null;
  chapters_count: number;
  chapters: Chapter[];
  tags: Tag[];
  is_enrolled: boolean;
  is_authenticated: boolean;
  first_video_url: string;
  first_presigned_video_url: string;
}
export interface Faq {
  id: number;
  answer: string;
  question: string;
}

export interface Instructor {
  id: number;
  image: StaticImageData;
  name: string;
  workedWith: string;
  workedWithBrands: StaticImageData[];
  experience: string;
  description: string;
  studentsPlaced: string;
}