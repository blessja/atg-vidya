import React from "react";
import CheckedIcon from "@/assets/icons/common/radio_button_checked.svg";
import UnCheckedIcon from "@/assets/icons/common/radio_button_unchecked.svg";
import Image from "next/image";

interface RadioButtonProps {
  checked: boolean | null;
  onClick?: () => void
}
export default function RadioButton({ checked, onClick }: RadioButtonProps) {
  return (
    <>
      {checked ? (
        <Image src={CheckedIcon} alt="radio_checked" className="cursor-pointer" onClick={onClick} />
      ) : (
        <Image src={UnCheckedIcon} alt="radio_unchecked" className="cursor-pointer" onClick={onClick} />
      )}
    </>
  );
}
