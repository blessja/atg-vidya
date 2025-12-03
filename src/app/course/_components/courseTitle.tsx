import Typography from "@/components/Typography/Typography";
import { formatDate } from "@/utils/utils";
import React from "react";

interface CourseTitleProps {
  title: string;
  created_at: string;
  className?: string;
}
export default function CourseTitle({ title, created_at, className }: CourseTitleProps) {
  return (
    <div className={`mb-6 lg:mb-12 ${className ? className : ""}`}>
      <Typography className="font-bold mb-1 font-roboto text-fluid-lg" as={"h1"}>
        {title}
      </Typography>
      <Typography variant="xs" className="font-bold font-roboto">
        By <span className="text-primary font-roboto"> Peter McKinnon </span> |{" "}
        {formatDate(created_at)}
      </Typography>
    </div>
  );
}
