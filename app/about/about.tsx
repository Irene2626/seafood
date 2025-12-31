"use client";

import Image from "next/image";
import { aboutImages, avatarlist } from "@/src/assets/images/images";

import { aboutSections, founders } from "@/src/data/app-data";
import { useState } from "react";

export default function AboutPage() {
  const [index, setIndex] = useState(0);
  const total = founders.length;
  const next = () => {
    setIndex((prev) => (prev + 1) % total);
  };
  const prev = () => {
    setIndex((prev) => (prev - 1 + total) % total);
  };
  return (
    <div className="flex flex-col items-center justify-center md:-mt-20">
      <div className="relative">
        <Image
          src={aboutImages.mission}
          alt="Mission"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 md:from-black/40 via-black/40 md:via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#ECF6F9]/100 via-[#ECF6F9]/20 to-transparent" />
        <div className="text-white absolute top-1/4 sm:top-1/3 left-0 px-4 xl:px-24 max-w-sm lg:max-w-lg xl:max-w-2xl z-2 ">
          <p className="text-[28px] sm:text-[36px] xl:text-[48px] font-bold">
            Our Mission
          </p>
          <p className="text-[12px] sm:text-[14px] xl:text-[20px]">
            loren ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>
      {/* section area */}
      <div className="flex flex-col justify-center items-center  w-full gap-6 sm:gap-[52px] ">
        <div className="max-w-7xl flex flex-col gap-3 items-center justify-center px-4">
          <div className="text-[#164479] flex flex-col items-center justify-center text-center gap-3">
            <p className="font-bold text-[28px]">What is HaiSengHuat?</p>
            <p className="text-[14px] xl:text-[16px]">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Aspernatur, officia fugiat et unde libero magni veritatis labore
              delectus perspiciatis, debitis perferendis voluptatem quo velit
              aliquam. Minus aut ducimus quis fugiat.
            </p>
          </div>
        </div>
        <div className="flex flex-col w-full items-center px-4">
          <div className="text-[#EA602E] grid grid-cols-2 sm:flex flex-row w-full max-w-7xl  sm:justify-between py-4 sm:py-9 gap-12 sm:gap-3">
            {aboutSections.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-2 sm:gap-4  lg:w-50 xl:w-[278px] text-center flex-wrap"
              >
                <p className="text-[12px] xl:text-[16px] font-bold">
                  {item.timeline}
                </p>
                <div className="border border-[#E0815E] border-dashed rounded-full p-2 ">
                  <Image
                    src={item.image}
                    alt={item.timeline}
                    className=" rounded-full object-cover "
                  />
                </div>
                <p className="text-[12px] xl:text-[16px]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        {/* founder */}
        <div className="bg-gradient-to-t from-[#2578BC] to-[#113756] w-full px-4 sm:py-6 py-4">
          <div className="flex flex-col items-center gap-4">
            <p className="text-[28px] font-bold text-white">Founder</p>

            {/* Slider container */}
            <div
              className="
        hidden md:flex w-full max-w-7xl gap-6
        md:overflow-visible md:snap-none
        md:flex-row
      "
            >
              {founders.map((founder) => (
                <div
                  key={founder.id}
                  className="
            flex-shrink-0 flex flex-col items-center gap-3
            text-center text-white
            w-full snap-center
            md:w-auto md:flex-1
          "
                >
                  <div className="rounded-full bg-[#516E83] p-2">
                    <Image
                      src={founder.image}
                      alt="Founder"
                      className="rounded-full w-[150px] object-cover"
                    />
                  </div>

                  <p className="text-sm leading-relaxed opacity-90 max-w-sm text-[14px] sm:text-[16px]">
                    {founder.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Slider Wrapper */}
            <div className="relative w-full max-w-3xl overflow-hidden md:hidden">
              {/* Track */}
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${index * 100}%)`,
                }}
              >
                {founders.map((founder, i) => (
                  <div
                    key={i}
                    className="w-full flex-shrink-0 flex flex-col items-center gap-3 text-center text-white px-4"
                  >
                    <div className="rounded-full bg-[#516E83] p-2">
                      <Image
                        src={founder.image}
                        alt="Founder"
                        className="rounded-full w-[150px] object-cover"
                      />
                    </div>

                    <p className="text-[14px] sm:text-[16px] leading-relaxed opacity-90 max-w-sm">
                      {founder.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Left Button */}
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 text-[#113756] rounded-full w-10 h-10 flex items-center justify-center hover:bg-white transition text-2xl"
              >
                ‹
              </button>

              {/* Right Button */}
              <button
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 text-[#113756] rounded-full w-10 h-10 flex items-center justify-center hover:bg-white transition text-2xl"
              >
                ›
              </button>
            </div>
          </div>
        </div>

        {/* summary */}
        <div className="text-[#164479] w-full max-w-7xl text-center flex flex-col items-center justify-center gap-3 px-4  mb-6 sm:mb-[52px]">
          <p className="font-bold text-[28px]">Summary</p>
          <p className="text-[14px] sm:text-[16px]">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore
            praesentium eligendi nesciunt eos hic expedita rem ea vitae, porro
            quidem adipisci nisi eveniet odio deserunt harum iusto, eum tempore
            possimus! Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Dolore praesentium eligendi nesciunt eos hic expedita rem ea vitae,
            porro quidem adipisci nisi eveniet odio deserunt harum iusto, eum
            tempore possimus!
          </p>
        </div>
      </div>
    </div>
  );
}
