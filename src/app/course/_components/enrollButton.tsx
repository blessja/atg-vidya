"use client";
import Button from "@/components/Button/Button";
import { openModal } from "@/store/slices/modal";
import React from "react";
import { useDispatch } from "react-redux";

export default function EnrollButton() {
  const dispatch = useDispatch();

  const handleOpen = () => {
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
    <Button
      className="px-4 py-2.5 font-roboto text-sm w-full mb-2"
      onClick={handleOpen}
    >
      Enroll now on the App
    </Button>
  );
}
