"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { ChevronDownIcon } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({
  items,
  title = "Frequently Asked Questions",
}: {
  items: FaqItem[];
  title?: string;
}) {
  return (
    <div className="w-full ">
      <h2 className="xl:text-2xl md:text-xl text-[18px] font-semibold text-[#113756]">
        {title}
      </h2>

      <Accordion
        type="single"
        collapsible
        defaultValue="item-0"
        className="w-full flex flex-col gap-2 py-4"
      >
        {items.map((item, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="border-b last:border-b border border-[#81B9CE] rounded-[6px] bg-[#ECF6F9]"
          >
            <AccordionTrigger className="px-4 py-3 text-left text-[16px] text-[#113756] accordion-trigger hover:no-underline cursor-pointer">
              {item.question}
              <ChevronDownIcon className="" />
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4 text-sm text-[#53A7C7]">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
