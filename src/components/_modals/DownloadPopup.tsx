"use client";
import React from "react";
import Modal from "./Modal";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "@/store/slices/modal";
import { RootState } from "@/store";
import QRPlayStore from "@/assets/images/qr-code/play-store.svg";
import Image from "next/image";
// import RadioButton from "../RadioButton/RadioButton";
// import PhoneInput from "../Inputs/PhoneInput";
// import Input from "../Inputs/Input";
// import Button from "../Button/Button";
// import AppleIcon from "@/assets/icons/home/apple-dark.svg";
// import GoogleIcon from "@/assets/icons/home/google.svg";

export default function DownloadPopup() {
  const handleClose = () => dispatch(closeModal());
  const dispatch = useDispatch();
  const { isOpen } = useSelector((state: RootState) => state.modal);

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="flex min-h-full items-center">
        <div className="w-[433px] min-h-96">
          <img
            src="/modal/modalPhone.png"
            alt="illustration"
            className="ml-[-13%] h-full w-full"
          />
        </div>
        <div className="flex-1">
          <h1 className="mb-3 text-2xl font-bold">Get Vidya App</h1>
          <p className="text-gray-darkest mb-10 text-xl">Scan the QR code to download!</p>

          <div className="flex justify-start gap-6">
            <div className="flex flex-col items-center">
              <Image src={QRPlayStore} alt="qr-_code_play_store" className="w-50" />
              <p className="font-semibold">Play store</p>
            </div>

            <div className="flex flex-col items-center">
              <Image src={QRPlayStore} alt="qr-_code_play_store" className="w-50" />
              <p className="font-semibold">App store</p>
            </div>
          </div>
          {/* <div className="flex items-center gap-10 mb-6">
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={handlePhone}
            >
              <RadioButton checked={radioValue === "phone"} />
              <h4
                className={`text-lg font-medium ${
                  radioValue === "phone" ? "text-black" : "text-gray-darkest"
                }`}
              >
                Phone
              </h4>
            </div>
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={handleEmail}
            >
              <RadioButton checked={radioValue === "email"} />
              <h4
                className={`text-lg font-medium ${
                  radioValue === "email" ? "text-black" : "text-gray-darkest"
                }`}
              >
                Email
              </h4>
            </div>
          </div> */}
          {/* {radioValue !== null && (
            <div className="flex items-center mb-10">
              {radioValue === "phone" && <PhoneInput />}
              {radioValue === "email" && (
                <Input placeholder="Enter your email address" />
              )}
              {radioValue !== null && (
                <Button className="ml-5">Share App link</Button>
              )}
            </div>
          )}
          <h2 className="text-gray-darkest text-xl font-light mb-6">
            Download app from
          </h2>
          <div className="lg:flex gap-6">
            <Button
              className="px-3 py-2 rounded-xl lg:flex justify-between items-center bg-white hover:bg-white/90 gap-2 border border-gray-darkest h-[55px]"
              variant="primaryBold"
              onClick={handleOpen}
            >
              <Image src={GoogleIcon} alt="playstore_icon" />
              <div className="flex flex-col items-start">
                <p className="font-medium leading-2.5 mb-1 text-black text-xs">
                  Download the App
                </p>
                <p className="lg:font-semibold text-xl text-black leading-[100%]">
                  App Store
                </p>
              </div>
            </Button>

            <Button
              className="px-3 py-2 rounded-xl lg:flex justify-between items-center bg-white hover:bg-white/90 gap-2 border border-gray-darkest h-[55px]"
              variant="primaryBold"
              onClick={handleOpen}
            >
              <Image src={AppleIcon} alt="playstore_icon" />
              <div className="flex flex-col items-start">
                <p className="font-medium leading-2.5 mb-1 text-black text-xs">
                  Download the App
                </p>
                <p className="lg:font-semibold text-xl text-black leading-[100%]">
                  App Store
                </p>
              </div>
            </Button>
          </div> */}
        </div>
      </div>
    </Modal>
  );
}
