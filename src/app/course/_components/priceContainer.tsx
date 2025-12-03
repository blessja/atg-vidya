"use client";
import Button from "@/components/Button/Button";
import Typography from "@/components/Typography/Typography";
import { openModal } from "@/store/slices/modal";
import React from "react";
import { useDispatch } from "react-redux";

interface PriceContainerProps {
  price: number;
  className?: string;
}
export default function PriceContainer({
  price,
  className,
}: PriceContainerProps) {
  const dispatch = useDispatch();

  const handleEnroll = () => {
    const userAgent =
      typeof window !== "undefined"
        ? navigator.userAgent || navigator.vendor
        : "";
    if (/android/i.test(userAgent)) {
      window.open(process.env.NEXT_PUBLIC_PLAY_STORE_APP, "_blank");
    } else if (/iPad|iPhone|iPod/.test(userAgent)) {
      window.open(process.env.NEXT_PUBLIC_APP_STORE_APP, "_blank");
    } else {
      dispatch(openModal());
    }
  };
  return (
    <div
      className={`py-1.5 px-4 flex justify-between items-center gap-3 bg-white lg:gap-8 ${
        className ? className : ""
      }`}
    >
      <div className="lg:flex lg:gap-2.5 items-center">
        <Typography
          as={"h3"}
          className="text-green-dark text-xl font-semibold font-roboto leading-7"
        >
          ₹ {price}
        </Typography>
        <Typography className="text-[13px] text-gray-darkest font-semibold font-roboto leading-normal">
          2 Days and 12:48 left
        </Typography>
      </div>
      <Button
        className="px-4 py-2.5 font-roboto text-sm"
        onClick={handleEnroll}
      >
        Enroll now on the App
      </Button>
    </div>
  );
}
