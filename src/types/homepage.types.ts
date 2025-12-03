import { CourseType } from "./course.types";

export interface HomeData {
  recommended_courses: CourseType[];
}

export interface UseGetHomepageResponse {
  courses: CourseType[];
  loading: boolean;
  incrementPage: () => void;
  reachedEnd: boolean
}
