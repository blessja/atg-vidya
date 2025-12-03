"use client";
import React, { useEffect, useState } from "react";
import Logo from "@/assets/icons/navbar/logo-vidya-full.svg";
// import Typography from "@/components/Typography/Typography";
import Image from "next/image";
import Link from "next/link";
import Button from "../Button/Button";
import { usePathname } from "next/navigation";
import { useDispatch } from "react-redux";
import { openModal } from "@/store/slices/modal";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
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

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      setIsScrolled(currentScrollPos > 150);
      
      // Show/hide navbar based on scroll direction
      setIsVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex w-full items-center justify-center transition-all duration-300 transform ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        isScrolled ? "bg-white/70 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="px-page-padding-x relative flex w-full max-w-[1500px] items-center justify-between py-3">
        {/* Logo */}
        <Link className="flex items-center gap-3" href={"/"}>
          <Image
            src={Logo}
            alt="logo"
            className="h-12 w-[120px] md:h-full md:w-full"
          />
          {/* <Typography
            variant="regularVariant"
            className="font-inter font-medium whitespace-nowrap capitalize"
          >
            Vidya
          </Typography> */}
        </Link>
        {/* Desktop nav */}
        <div className="ml-16 hidden w-full items-center justify-between md:flex">
          {/* Left: Logo + Links */}
          <div className="flex items-center gap-10">
            <ul className="ml-8 flex gap-6">
              <li>
                <Link
                  href="/students"
                  className={`font-inter font-medium hover:text-[#1668E4] ${
                    pathname === "/students" && "text-[#1668E4]"
                  }`}
                >
                  For Students
                </Link>
              </li>
              <li>
                <Link
                  href="/business"
                  className={`font-inter font-medium hover:text-[#1668E4] ${
                    pathname === "/business" && "text-[#1668E4]"
                  }`}
                >
                  For Business
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  className={`font-inter font-medium hover:text-[#1668E4] ${
                    pathname === "/features" && "text-[#1668E4]"
                  }`}
                >
                  Features
                </Link>
              </li>
               <li>
                <Link
                  href="/business"
                  className={`font-inter font-medium hover:text-[#1668E4] ${
                    pathname === "/business" && "text-[#1668E4]"
                  }`}
                >
                  For Businesses
                </Link>
              </li>
              {/*
              <li>
                <Link
                  href="#"
                  className="font-inter font-medium hover:text-[#1668E4]"
                >
                  For Universities
                </Link>
              </li> */}
            </ul>
          </div>
          {/* Right: Button */}
          <Button onClick={handleOpen}>Download the App</Button>
        </div>
        {/* Hamburger icon */}
        <button
          className="block p-2 transition-transform duration-300 md:hidden"
          style={{
            transform: menuOpen
              ? "rotate(90deg) scale(1.15)"
              : "rotate(0deg) scale(1)",
          }}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Open navigation"
        >
          {menuOpen ? (
            <HiOutlineXMark size={24} />
          ) : (
            <HiOutlineBars3 size={24} />
          )}
        </button>
        {/* Simple mobile nav menu */}
        {menuOpen && (
          <div className="animate-fade-in-down absolute top-full left-0 z-40 w-full bg-amber-50 shadow transition-all duration-300 md:hidden">
            <ul className="flex flex-col gap-1 px-4 py-3">
              <li>
                <Link
                  href="/"
                  className={`font-inter block py-2 font-medium ${
                    pathname === "/" ? "text-[#1668E4]" : ""
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  For individuals
                </Link>
              </li>
               <li>
                <Link
                  href="/business"
                  className={`font-inter block py-2 font-medium ${
                    pathname === "/business" ? "text-[#1668E4]" : ""
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  For Businesses
                </Link>
              </li>
              {/*
              <li>
                <Link
                  href="#"
                  className="block font-inter font-medium py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  For Universities
                </Link>
              </li> */}
            </ul>
            <div className="px-2 pb-4">
              <Button
                onClick={() => {
                  setMenuOpen(false);
                  handleOpen();
                }}
              >
                Download The App
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Animation keyframes for menu */}
      <style jsx global>{`
        @keyframes fade-in-down {
          0% {
            opacity: 0;
            transform: translateY(-16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </nav>
  );
}
