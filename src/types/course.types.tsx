// types/Course.types.ts
export interface CourseType {
  id: string | number;
  title: string;
  presigned_image_url: string;
  image_url: string;
  instructor_name: string;
  slug: string;
}
