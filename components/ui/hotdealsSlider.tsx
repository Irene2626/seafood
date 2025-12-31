"use client";

import useEmblaCarousel from "embla-carousel-react";

interface HotDealsSliderProps<T> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
}

export default function HotDealsSlider<T>({
  data,
  renderItem,
}: HotDealsSliderProps<T>) {
  const [emblaRef] = useEmblaCarousel({ loop: false, align: "start" });

  return (
    <div className="w-full overflow-hidden" ref={emblaRef}>
      <div className="flex gap-4 px-0 md:px-2 py-4 text-sm xl:text-lg ">
        {data.map((item, i) => renderItem(item, i))}
      </div>
    </div>
  );
}
