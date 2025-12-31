"use client";

import { useEffect } from "react";

type Props = {
  open: boolean;
  message: string;
  onClose: () => void;
};

export default function CartToast({ open, message, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onClose, 2500);
    return () => clearTimeout(t);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="
        fixed top-14 md:top-6 right-6 z-4 text-[12px] md:text-[16px]
        bg-[#113756] text-white
        px-4 py-3 rounded-xl shadow-lg
        animate-in fade-in slide-in-from-top-3 duration-300 fade-out slide-out-to-top-3
      "
    >
      {message}
    </div>
  );
}
