"use client";

import React from "react";
import clsx from "clsx";

export interface MarqueeProps {
  items: string[];
  speed?: number; // lower = slower
  dotColor?: string;
  textColor?: string;
  className?: string;
}

export function Marquee({
  items,
  speed = 15,
  dotColor = "#113756",
  textColor = "#DFEAFF",
  className,
}: MarqueeProps) {
  return (
    <div
      className={clsx(
        "w-full overflow-hidden marquee-fade rounded-[6px] py-2",
        className
      )}
    >
      <div className="marquee-wrapper px-4">
        {/* Track A */}
        <div
          className="marquee-track"
          style={{
            animationDuration: `${speed}s`,
            color: textColor,
          }}
        >
          {items.map((text, i) => (
            <span key={i} className="inline-flex items-center text-sm">
              {text}
              <span className="px-2" style={{ color: dotColor }}>
                •
              </span>
            </span>
          ))}
        </div>

        {/* Track B */}
        <div
          className="marquee-track"
          style={{
            animationDuration: `${speed}s`,
            color: textColor,
          }}
        >
          {items.map((text, i) => (
            <span key={`dup-${i}`} className="inline-flex items-center text-sm">
              {text}
              <span className="px-2" style={{ color: dotColor }}>
                •
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
