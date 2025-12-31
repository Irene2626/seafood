"use client";

import { Marquee } from "@/components/ui/marquee";
import Image from "next/image";
// file
import BannerCarousel from "./BannerCarousel";
import {
  CookingList,
  customerReviews,
  deals,
  FAQList,
  listItems as items,
  newArrivals,
} from "@/src/data/app-data";
import { benefitRows } from "@/src/data/app-data";
import HotDealsSlider from "@/components/ui/hotdealsSlider";
import { Star } from "@/components/ui/star";
import CustomerReviewSlider from "@/components/ui/customerReviewSlider";
import { FaqAccordion } from "@/components/ui/faqAccordion";

import { OtherIcons } from "@/src/assets/icons/icons";
import { useRouter } from "next/navigation";

function BenefitItem({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex flex-col flex-3 border border-[#81B9CE] rounded-2xl w-full p-4 justify-start md:justify-center">
      <div className="flex flex-col justify-center items-center gap-3 text-[#113756] text-2xl font-light">
        <Image src={icon} alt={label} className="xl:w-[120px] md:w-20 w-12 " />
        <p className="xl:text-xl md:text-[18px] text-[14px] font-light text-center">
          {label}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center gap-6 md:gap-8 font-sans relative bg-[#ECF6F9] md:-mt-20">
      <div className="flex flex-col items-center justify-center gap-0 md:gap-8 w-full">
        <BannerCarousel />
        <div className="w-full xl:max-w-7xl px-0 md:px-4">
          <div className=" w-full bg-[#EA602E] md:rounded-[6px] mx-auto">
            <div className="flex flex-col">
              <Marquee items={items} speed={15} />
            </div>
          </div>
        </div>
      </div>

      <div className="text-black max-w-7xl w-full space-y-6 px-4">
        <div className="grid grid-cols-3 grid-rows-2 w-full justify-between gap-2 xl:gap-4">
          {benefitRows.map((item, i) => (
            <BenefitItem key={i} icon={item.icon} label={item.label} />
          ))}
        </div>
      </div>
      <div className="w-full max-w-7xl pl-4 ">
        <div className="flex flex-row justify-between items-center pr-4">
          <h2 className="xl:text-2xl md:text-xl text-[18px] font-semibold text-[#113756] ">
            Hot Deals
          </h2>
          <span
            onClick={() => router.push("/product")}
            className="xl:text-[16px] md:text-[16px] text-[16px] font-regular text-[#113756] cursor-pointer flex flex-row items-center gap-2"
          >
            See all
            <Image
              src={OtherIcons.narrowright}
              alt="arrow right"
              className="w-5 h-5"
            />
          </span>
        </div>
        <HotDealsSlider
          data={deals}
          renderItem={(item, i) => (
            <div
              key={i}
              className="xl:min-w-[320px] min-w-36 sm:min-w-[220px] max-w-[320px]  flex flex-col border border-[#4B4B4B] rounded-2xl overflow-hidden text-black cursor-pointer hover:scale-105 hover:shadow-md transition-all"
            >
              <div className="relative">
                <Image
                  src={item.image}
                  alt={item.name}
                  className="h-24 sm:h-38 md:h-52"
                />

                <Image
                  src={item.tag}
                  alt="Tag"
                  className="absolute xl:-top-12 xl:-right-10 xl:w-[180px] xl:h-[180px] w-30 h-30 sm:w-40 sm:h-40 sm:-right-8 sm:-top-12 -right-6 -top-8"
                />

                <p className="absolute xl:top-10 xl:right-5 text-xl font-bold text-white top-6 text-[12px] sm:text-[16px] sm:right-4 right-3">
                  {item.price}
                </p>
                <p className="absolute xl:top-16 xl:right-6 xl:text-[12px] font-bold text-white sm:top-12 top-10 text-[8px] sm:text-[10px] right-4 sm:right-5">
                  {item.unit}
                </p>
              </div>

              <div className="bg-[#E2F0FB] text-[#113756] text-left py-2 px-2">
                {item.name}
              </div>
            </div>
          )}
        />
      </div>
      <div className="w-full max-w-7xl pl-4">
        <div className="flex flex-row justify-between items-center pr-4">
          <h2 className="xl:text-2xl md:text-xl text-[18px] font-semibold text-[#113756] ">
            New Arrivals
          </h2>
          <span
            onClick={() => router.push("/product")}
            className="xl:text-[16px] md:text-[16px] text-[16px] font-regular text-[#113756] cursor-pointer flex flex-row items-center gap-2"
          >
            See all
            <Image
              src={OtherIcons.narrowright}
              alt="arrow right"
              className="w-5 h-5"
            />
          </span>
        </div>
        <HotDealsSlider
          data={newArrivals}
          renderItem={(item, i) => (
            <div
              key={i}
              className="xl:min-w-[320px] min-w-36 sm:min-w-[220px] max-w-[320px] flex flex-col border border-[#4B4B4B] rounded-2xl overflow-hidden text-black cursor-pointer hover:scale-105 hover:shadow-md transition-all"
            >
              <div className="relative">
                <Image
                  src={item.image}
                  alt={item.name}
                  className="h-24 sm:h-38 md:h-52"
                />

                <Image
                  src={item.tag}
                  alt="Tag"
                  className="absolute xl:-top-12 xl:-right-10 xl:w-[180px] xl:h-[180px] w-30 h-30 sm:w-40 sm:h-40 sm:-right-8 sm:-top-12 -right-6 -top-8"
                />

                <p className="absolute xl:top-10 xl:right-5 text-xl font-bold text-white top-6 text-[12px] sm:text-[16px] sm:right-4 right-3">
                  {item.price}
                </p>
                <p className="absolute xl:top-16 xl:right-6 xl:text-[12px] font-bold text-white sm:top-12 top-10 text-[8px] sm:text-[10px] sm:right-5 right-4">
                  {item.unit}
                </p>
              </div>

              <div className="bg-[#E2F0FB] text-[#113756] text-left px-2 py-2">
                {item.name}
              </div>
            </div>
          )}
        />
      </div>
      <div className="w-full max-w-7xl px-4">
        <div className="flex flex-row justify-between items-center">
          <h2 className="xl:text-2xl md:text-xl text-[18px] font-semibold text-[#113756] ">
            You can do ...
          </h2>
          {/* <span className="xl:text-xl md:text-[16px] text-[16px] font-medium text-[#113756] cursor-pointer">
            others
          </span> */}
        </div>

        <div className="flex justify-between gap-4 md:gap-4 py-4 flex-wrap lg:flex-nowrap lg:flex-row">
          {CookingList.map((item, i) => (
            <div key={i} className="relative flex justify-center items-center">
              <Image
                src={item.image}
                alt={item.name}
                className="rounded-2xl lg:w-[300px] w-full object-cover"
              />

              <div className="absolute bg-[#BEB9B9]/60 w-full text-center text-white  sm:text-[18px] lg:text-sm xl:text-lg px-3 py-1 ">
                {item.name}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full max-w-7xl px-4">
        <div className="flex flex-row justify-between items-center">
          <h2 className="xl:text-2xl md:text-xl text-[18px] font-semibold text-[#113756] ">
            Customer Reviews
          </h2>
        </div>

        <CustomerReviewSlider
          data={customerReviews}
          renderItem={(item, i) => (
            <div
              key={i}
              className="flex flex-col items-center bg-[#E6F4FF] border border-[#6D92AF] w-full
                   md:w-[380px] h-[150px] rounded-md p-3 gap-2 shrink-0 cursor-pointer"
            >
              {/* TOP ROW: avatar + name + stars */}
              <div className="flex flex-row justify-start w-full items-center gap-3">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={50}
                  height={50}
                  className="rounded-full"
                />

                <div className="flex flex-col">
                  <p className="text-xl font-medium text-[#113756] leading-none">
                    {item.name}
                  </p>

                  {/* Render stars */}
                  <div className="flex flex-row mt-1">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-5 h-5 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>

              {/* REVIEW TEXT */}
              <div className="flex flex-col justify-start w-full font-light text-sm text-[#113756]">
                <p>{item.review}</p>
              </div>
            </div>
          )}
        />
      </div>
      <div className="w-full max-w-7xl px-4 mb-8">
        <div className="w-full">
          <FaqAccordion items={FAQList} title="FAQ" />
        </div>
      </div>
    </div>
  );
}
