import Image from "next/image";
import React from "react";
import { CourseType } from "@/types/course.types";
import Link from "next/link";
import Button from "../Button/Button";

type CourseProps = CourseType & {
  variant?: number;
};

export default function CourseV2({
  id,
  presigned_image_url,
  title,
  instructor_name,
}: CourseProps) {
  return (
    <Link
      href={`/course/${id}`}
      className={`rounded-lg w-full  lg:max-w-[302px] lg:h-[340px] shadow-[0px_2px_2px_0px_#0000000f]`}
    >
      <Image
        src={presigned_image_url}
        alt="course_image"
        className="w-full rounded-t-lg h-[184px] object-cover lg:h-[170px]"
        width={100}
        height={126}
      />
      <div className="px-3 pt-3 pb-5 font-roboto">
        <h1 className="font-semibold mb-4 text-2xl">{title}</h1>
        <h6 className="font-medium mb-1 text-primary text-base">
          {instructor_name}
        </h6>
        <p className="text-sm text-gray mb-12">Software engineer at Zendesk</p>

        <Button className="py-2 px-6 font-bold text-base">Explore course</Button>
      </div>
    </Link>
  );
}
