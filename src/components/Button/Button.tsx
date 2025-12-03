"use client";

import React, { useRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "primaryBold";
  children: React.ReactNode;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.className = "ripple";

    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) ripple.remove();

    button.appendChild(circle);
  };

  const baseStyles =
    "relative overflow-hidden text-base rounded-full transition-all duration-300 shadow-md";

  const variantStyles = {
    primary: `
      bg-gradient-to-b from-[#4DA5FF] to-[#1668E4]
      text-white hover:from-[#5AB0FF] hover:to-[#1E70F0]
      font-inter font-semibold
      flex items-center justify-center
      leading-normal px-3 py-2
      text-[14px] md:text-base
      min-h-[40px] max-h-[40px] md:min-h-[48px] md:max-h-[48px]
      w-[156px] min-w-[156px]
      md:w-[190px] md:min-w-[190px]
      rounded-full
    `,
    secondary: `
      bg-white text-black hover:bg-gray-100
      rounded-full border border-[#CED4DA]
    `,
    primaryBold: `
      bg-gradient-to-b from-[#4DA5FF] to-[#1668E4]
      text-white hover:from-[#5AB0FF] hover:to-[#1E70F0]
      font-inter font-bold
    `,
  };

  return (
    <button
      ref={buttonRef}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onMouseDown={(e) => {
        createRipple(e);
        props.onClick?.(e);
      }}
      {...props}
    >
      {children}
    </button>
  );
}
