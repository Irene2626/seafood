"use client";
import logo from "@/src/assets/images/logo.png";
import { PaymentIcons, SocialIcons } from "@/src/assets/icons/icons";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import path from "path";

export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <div className="bg-[#113756] w-full flex flex-col items-center py-4 gap-3">
      <div className="w-full max-w-7xl flex flex-col  px-4 ">
        <div className="flex flex-col lg:flex-row justify-center items-center lg:justify-between gap-6">
          <div className="flex flex-col text-sm items-center lg:items-start lg:w-[350px] gap-3">
            <Image
              src={logo}
              alt="logo"
              className="md:w-24 md:h-20 w-20 h-16"
            />
            <div className="text-white text-[12px] font-light flex flex-col gap-1 text-center md:w-1/2 lg:w-full lg:text-start">
              <p className="xl:text-[14px]">Seafood Supplies Sdn Bhd</p>
              <p className="text-[10px]">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Eligendi tempore obcaecati dolor aliquam enim magni.obcaecati
                dolor aliquam enim magni.
              </p>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row text-sm text-white gap-6 lg:gap-[70px] w-full justify-center lg:justify-end lg:items-start items-center">
            <div className="hidden md:flex flex-col  h-full justify-between gap-3">
              <p className="font-bold text-[14px] text-center lg:text-start">
                Quick Link
              </p>
              <div className="flex flex-col lg:flex-row gap-3 xl:gap-6 text-[12px]">
                <div className="flex flex-row lg:flex-col gap-3  justify-center">
                  <span
                    onClick={() => {
                      if (pathname === "/") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      } else {
                        router.push("/");
                      }
                    }}
                    className="cursor-pointer"
                  >
                    Home
                  </span>
                  <span
                    onClick={() => {
                      if (pathname === "/product") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      } else {
                        router.push("/product");
                      }
                    }}
                    className="cursor-pointer"
                  >
                    Product
                  </span>
                  <span
                    onClick={() => {
                      if (pathname === "/about") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      } else {
                        router.push("/about");
                      }
                    }}
                    className="cursor-pointer"
                  >
                    Our Story
                  </span>
                  <span
                    onClick={() => {
                      if (pathname === "/mail") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      } else {
                        router.push("/mail");
                      }
                    }}
                    className="cursor-pointer"
                  >
                    Contact
                  </span>
                </div>
                <div className="flex flex-row lg:flex-col gap-3 justify-start">
                  <span className="cursor-pointer">Feedback</span>
                  <span className="cursor-pointer">Careers</span>
                  <span className="cursor-pointer">Terms & Conditions</span>
                </div>
              </div>
            </div>
            <div className="flex flex-row md:flex-col gap-6 lg:gap-6 w-full lg:w-fit justify-center lg:justify-end lg:items-start items-center">
              <div className="hidden md:flex flex-col lg:items-start items-center gap-3">
                <p className="font-bold text-[14px] text-center lg:text-start ">
                  Follow Us
                </p>
                <div className="flex flex-row gap-4">
                  <div className="grid grid-cols-3 md:flex flex-row gap-4 w-full ">
                    <Image
                      src={SocialIcons.facebook}
                      alt="facebook"
                      className="w-6 lg:w-8 cursor-pointer"
                    />
                    <Image
                      src={SocialIcons.instagram}
                      alt="instagram"
                      className="w-6 lg:w-8 cursor-pointer"
                    />
                    {/* <Image
                      src={SocialIcons.Whatapps}
                      alt="whatapps"
                      className="w-6 lg:w-8 cursor-pointer"
                    /> */}
                    <Image
                      src={SocialIcons.messager}
                      alt="messager"
                      className="w-6 lg:w-8 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col lg:items-start items-center gap-3">
                <p className="font-bold text-[14px] text-center lg:text-start">
                  Support Bank Payment
                </p>
                <div className="flex flex-row gap-4">
                  <div className="grid grid-cols-4 md:flex flex-row gap-2">
                    <Image
                      src={PaymentIcons.applepay}
                      alt="applepay"
                      className="bg-white rounded-full border border-[#D9D9D9] w-auto h-6 lg:h-8"
                    />
                    <Image
                      src={PaymentIcons.fpx}
                      alt="fpx"
                      className="bg-white rounded-full border border-[#D9D9D9] w-auto h-6 lg:h-8"
                    />
                    <Image
                      src={PaymentIcons.visa}
                      alt="visa"
                      className="bg-white rounded-full border border-[#D9D9D9] w-auto h-6 lg:h-8 "
                    />
                    <Image
                      src={PaymentIcons.mastercard}
                      alt="mastercard"
                      className="bg-white rounded-full border border-[#D9D9D9] w-auto h-6 lg:h-8 "
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-400 w-full h-0.5 px-4"></div>
      <div className="md:text-sm text-[12px] text-gray-400 px-4">
        Copyright © 2025 Seafood Sdn Bhd. All rights reserved.
      </div>
    </div>
  );
}
