"use client";
import { useState } from "react";

interface InputProps {
   placeholder: string
}
export default function Input({placeholder}: InputProps) {
  const [phone, setPhone] = useState("");
  const [hovered, setHovered] = useState(false);

  const containerClass = `flex items-center border rounded-lg px-3 py-2 h-12 bg-white transition-all w-[256px] ${
    phone || hovered ? "border-primary" : "border-[#CED4DA]"
  }`;

  return (
    <div
      className={containerClass}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <input
        type="tel"
        placeholder={placeholder}
        className="flex-1 pl-2 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
    </div>
  );
}
