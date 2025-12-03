import Image from "next/image";
import React from "react";
import Typography from "../Typography/Typography";
import { CourseType } from "@/types/course.types";
import Link from "next/link";

type CourseProps = CourseType & {
  variant?: number;
};

export default function Course({
  presigned_image_url,
  image_url,
  title,
  instructor_name,
  slug
}: CourseProps) {


  return (
    <Link
      href={`/course/${slug}`}
      className={`rounded-lg w-full overflow-hidden h-[252px] md:max-w-[302px] md:h-[340px] shadow-[0px_2px_2px_0px_#0000000f]`}
    >
      <Image
        src={presigned_image_url || image_url}
        alt="course_image"
        className="w-full rounded-t-lg h-[126px] object-cover lg:h-[170px]"
        width={100}
        height={126}
      />
      <div className="p-2 lg:px-5 lg:py-3">
        <Typography
          as={"h6"}
          className="font-medium mb-1 lg:mb-3 lg:text-[18px]"
        >
          {title}
        </Typography>
        <Typography
          as={"h6"}
          className="font-normal mb-1 text-primary"
          variant="xs"
        >
          {instructor_name}
        </Typography>
        <Typography
          as={"h6"}
          className="font-inter font-bold mb-1 text-gray text-[10px]"
        >
          Software engineer at Zendesk
        </Typography>
      </div>
    </Link>
  );
}
