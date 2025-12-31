"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";

interface CustomerReviewSliderProps<T> {
  data: T[];
  renderItem: (item: T, i: number) => React.ReactNode;
}

export default function CustomerReviewSlider<T>({
  data,
  renderItem,
}: CustomerReviewSliderProps<T>) {
  const autoplay = Autoplay({ delay: 3000, stopOnInteraction: false });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [autoplay]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const selectHandler = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", selectHandler);
    selectHandler();
  }, [emblaApi]);

  return (
    <div className="w-full">
      {/* SLIDER */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 px-4 py-4">
          {data.map((item, i) => renderItem(item, i))}
        </div>
      </div>

      {/* DOTS */}
      {/* <div className="flex justify-center mt-2 gap-2">
        {data.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`w-10 h-1 rounded-full transition-all ${
              selectedIndex === i
                ? "bg-[#113756] w-10"
                : "bg-[#D5EFF9] hover:bg-[#C4DFE9] hover:cursor-pointer"
            }`}
          />
        ))}
      </div> */}
    </div>
  );
}
