"use client";
import { ReactNode, useEffect, useState } from "react";
import CloseIcon from "@/assets/icons/common/close.svg";
import Image from "next/image";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({ isOpen, onClose, children }: ModalProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Trigger animation on mount
      setShow(true);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center
       bg-[#00000080] bg-opacity-50"
      onClick={onClose}
    >
      <div
        className={`py-15 px-20 pb-10 rounded-xl shadow-lg max-w-[1080px] w-full relative gap-10
           bg-[#FAF2DD] transform transition-all duration-300 ${
          show ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={CloseIcon}
          alt="cross_icon"
          className="absolute right-5 top-5 cursor-pointer p-1.5 rounded-full hover:bg-black/10 active:bg-black/15 transition w-8"
          onClick={onClose}
        />

        {children}
      </div>
    </div>
  );
}
