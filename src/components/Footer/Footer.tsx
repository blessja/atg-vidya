"use client";
import React from "react";
import Image from "next/image";
import Typography from "../Typography/Typography";
import Button from "../Button/Button";
import { useDispatch } from "react-redux";
import { openModal } from "@/store/slices/modal";
import Logo from "@/assets/icons/navbar/logo-vidya-full.svg";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const dispatch = useDispatch();

  const handleOpen = () => {
    const userAgent = typeof window !== "undefined" ? navigator.userAgent || navigator.vendor : "";
    if (/android/i.test(userAgent)) {
      window.open(process.env.NEXT_PUBLIC_PLAY_STORE_APP, "_blank");
    } else if (/iPad|iPhone|iPod/.test(userAgent)) {
      window.open(process.env.NEXT_PUBLIC_APP_STORE_APP, "_blank");
    } else {
      dispatch(openModal());
    }
  };

  return (
    <footer className="flex w-full flex-col items-center justify-center bg-[#FFFFD7] py-10">
      <div className="px-page-padding-x w-full max-w-[1500px]">
        {/* Top Row */}
        <div className="flex w-full flex-col md:flex-row md:items-center md:justify-between">
          {/* Left: Heading */}
          <Typography
            as="h2"
            className="font-inter mb-6 text-[20px] font-semibold text-[#3D4C5E] md:mb-0 md:text-left lg:text-[32px]"
          >
            Start your Personalized Learning,
            <br />
            with our AI-powered Courses
          </Typography>
          {/* Right: Button */}
          <div className="flex w-full md:w-auto md:items-center md:justify-end">
            <Button onClick={handleOpen}>Download the App</Button>
          </div>
        </div>
        {/* Bottom Row */}
        <div className="mt-10 flex w-full flex-col md:flex-row md:items-center md:justify-between">
          {/* Left: Logo + Socials */}
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <Image
                src={Logo}
                alt="logo"
                width={32}
                height={32}
                className="h-12 w-[120px] md:w-36"
              />
            </div>
            <div className="mt-4 flex gap-6 md:mt-0">
              <a
                href="https://www.instagram.com/atg.world/"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F7FF] p-2 lg:h-14 lg:w-14"
              >
                <AiFillInstagram className="text-[#1668E4]" size={35} />
              </a>
              <a
                href="https://www.linkedin.com/company/across-the-globe-atg-/"
                aria-label="Linkedin"
                target="_blank"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F7FF] p-2 lg:h-14 lg:w-14"
              >
                <FaLinkedin className="text-[#1668E4]" size={30} />
              </a>
            </div>
          </div>
          {/* Right: Copyright */}
          <p className="font-helvetica mt-6 text-center text-[12px] text-[#3D4C5E] md:mt-0 md:text-right lg:text-[20px]">
            © {new Date().getFullYear()} Vidya Pvt Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
