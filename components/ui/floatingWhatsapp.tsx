"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { OtherIcons } from "@/src/assets/icons/icons";
import { useRouter } from "next/navigation";
import { useCart } from "@/src/context/cartContext";

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [breakpoint]);

  return isMobile;
}

export default function FloatingActions() {
  // const [open, setOpen] = useState(false);
  // const router = useRouter();
  // const { cart } = useCart();
  // const isMobile = useIsMobile();

  // const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* DESKTOP: WhatsApp only */}
      <a
        href="https://wa.me/60123456789"
        target="_blank"
        rel="noopener noreferrer"
        className="
          w-12 h-12 rounded-full bg-[#25D366]
          flex items-center justify-center
          shadow-lg hover:scale-105
          transition-transform
        "
      >
        <Image src={OtherIcons.Whatapps} alt="WhatsApp" />
      </a>

      {/* MOBILE: full floating menu */}
      {/* {isMobile && (
        <div className="flex flex-col items-center gap-3">
       
          <button
            onClick={() => router.push("/cart")}
            className={`
            relative
            w-12 h-12 rounded-full bg-white
            flex items-center justify-center
            shadow-lg
            transition-all duration-300 cursor-pointer
            ${
              open
                ? "opacity-100 scale-100"
                : "opacity-0 scale-90 pointer-events-none"
            }
          `}
          >
            <Image src={OtherIcons.cart} alt="Cart" className="w-8 h-8" />

            {itemCount > 0 && (
              <span
                className="
              absolute -top-1 -right-1
              min-w-[20px] h-5 px-1
              bg-[#EA602E] text-white
              text-xs font-bold
              rounded-full flex items-center justify-center
            "
              >
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>

   
          <a
            href="https://wa.me/60123456789"
            target="_blank"
            rel="noopener noreferrer"
            className={`
            w-12 h-12 rounded-full bg-[#25D366]
            flex items-center justify-center
            shadow-lg transition-all duration-300
            ${
              open
                ? "opacity-100 scale-100"
                : "opacity-0 scale-90 pointer-events-none"
            }
          `}
          >
            <Image src={OtherIcons.Whatapps} alt="WhatsApp" />
          </a>

        
          <button
            onClick={() => setOpen((v) => !v)}
            className="
            w-12 h-12 rounded-full bg-white
            flex items-center justify-center
            shadow-xl hover:scale-105
            transition-transform cursor-pointer
          "
          >
            <Image src={OtherIcons.dots} alt="Menu" className="w-8 h-8" />
          </button>
        </div>
      )} */}
    </div>
  );
}
