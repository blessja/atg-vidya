"use client";
import { useState } from "react";

export default function PhoneInput() {
  const [phone, setPhone] = useState("");
  const [hovered, setHovered] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");

  const containerClass = `flex items-center border rounded-lg px-3 py-2 h-12 bg-white transition-all w-[256px] ${
    phone || hovered ? "border-primary" : "border-[#CED4DA]"
  }`;

  return (
    <div
      className={containerClass}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <select
        value={countryCode}
        onChange={(e) => setCountryCode(e.target.value)}
        className="text-black bg-transparent outline-none appearance-one font-roboto text-sm font-medium"
      >
        <option value="+91">+91</option>
        <option value="+1">+1</option>
        <option value="+44">+44</option>
        <option value="+61">+61</option>
      </select>

      <div className="h-[15px] bg-[#CED4DA] w-[1px] ml-1.5 mr-2.5"></div>
      <input
        type="tel"
        placeholder="Type Phone no."
        className="flex-1 pl-2 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
    </div>
  );
}
