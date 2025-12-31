"use client";

import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import { IMAGES } from "@/src/assets/images/images";
import { useEffect, useState } from "react";

export default function BannerCarousel() {
  const banners = [IMAGES.Banner, IMAGES.Banner, IMAGES.Banner];
  const [current, setCurrent] = useState(0);
  const [api, setApi] = useState<CarouselApi | null>(null);

  useEffect(() => {
    if (!api) return;

    // Set initial slide
    setCurrent(api.selectedScrollSnap());

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <div className="w-full mx-auto relative">
      <Carousel
        opts={{
          loop: true,
          align: "start",
        }}
        plugins={[
          Autoplay({
            delay: 3000, // 3 seconds
            stopOnInteraction: false,
          }),
        ]}
        className="w-full"
        setApi={setApi}
      >
        <CarouselContent className="">
          {banners.map((img, index) => (
            <CarouselItem
              key={index}
              onClick={() => setCurrent(index)}
              className="cursor-pointer"
            >
              <Image
                src={img}
                alt={`Banner ${index}`}
                width={2000}
                height={400}
                className="w-full h-auto object-cover "
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Dots */}
      <div className="flex justify-center space-x-2 z-10 absolute bottom-2 left-1/2 transform -translate-x-1/2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              current === index ? "bg-black w-2 " : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
