"use client";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import DownloadPopup from "./DownloadPopup";

export default function Modals() {
  const { isOpen } = useSelector((state: RootState) => state.modal);

  return <>{isOpen && <DownloadPopup />}</>;
}
