"use client";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { OtherIcons } from "@/src/assets/icons/icons";

import "leaflet/dist/leaflet.css";

export default function Mail() {
  return (
    <div className="flex flex-col justify-center items-center w-full my-4 md:my-[52px] ">
      <div className=" flex flex-col lg:flex-row p-4 w-full max-w-7xl gap-4">
        <div className="bg-[#113756] text-[#ECF6F9]  w-full rounded-xl flex flex-row flex-7 order-2 lg:order-1">
          <div className="flex flex-col  w-full p-4">
            <div className="flex flex-col text-center text-2xl font-bold">
              Get your own seafood ingredients
            </div>
            <form className="p-4 flex flex-col gap-4 max-w-full">
              <div className="flex flex-col w-full">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Name"
                  className="bg-white text-black border border-gray-300 rounded-md p-2 w-full"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-4 flex-5">
                <div className="flex flex-col">
                  <label>Contact No</label>
                  <input
                    type="tel"
                    placeholder="Contact No"
                    className="bg-white text-black border border-gray-300 rounded-md p-2 w-full"
                  />
                </div>
                <div className="flex flex-col flex-7 w-full">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="Email"
                    className="bg-white text-black border border-gray-300 rounded-md p-2 w-full"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <label>Name</label>
                <textarea
                  placeholder="Name"
                  className="bg-white text-black border border-gray-300 rounded-md p-2 w-full"
                />
              </div>
            </form>
            <div className="flex flex-col justify-center items-center px-4">
              <Button className="w-full bg-[#EA602E] cursor-pointer hover:bg-[#cf4e23] text-white">
                Submit
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col flex-5 items-center w-full text-[#113756] gap-4 order-1 lg:order-2">
          <div className="flex flex-col  w-full h-full rounded-lg border-2 border-[#53A6C7] border-dashed  gap-2 p-4">
            <div className="flex flex-col items-center justify-center text-2xl font-bold text-[#53A6C7]">
              Our Details
            </div>
            <div className="h-px w-full bg-[#53A6C7] rounded-full"></div>
            <div className="flex flex-col items-start gap-4 my-4">
              <div className="flex flex-row gap-2 items-center">
                <Image
                  src={OtherIcons.office}
                  alt="Company name"
                  className="w-5 h-5"
                />
                <div>
                  <p className="text-[16px]">Seafod Supplies Sdn Bhd</p>
                </div>
              </div>
              <div className="flex flex-row gap-2 items-center">
                <Image
                  src={OtherIcons.email}
                  alt="Smart phone"
                  className="w-5 h-5"
                />
                <p className="text-[16px]">seafood@supplies.com</p>
              </div>
              <div className="flex flex-row gap-2 items-center">
                <Image
                  src={OtherIcons.smartphone}
                  alt="Smart phone"
                  className="w-5 h-5"
                />
                <p className="text-[16px]">+60 12-345 6789</p>
              </div>

              <div className="flex flex-row gap-2 items-center">
                <Image
                  src={OtherIcons.clock}
                  alt="Location"
                  className="w-5 h-5"
                />
                <div className="flex flex-col">
                  <p className="text-[16px]">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-[16px]">Sat: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
              <div className="flex flex-row gap-2 items-center">
                <Image
                  src={OtherIcons.location}
                  alt="Location"
                  className="w-5 h-5"
                />
                <p className="text-[16px]">
                  Jalan DM2, Desa Millennia, 47150 Puchong, Selangor
                </p>
              </div>
            </div>
          </div>
          {/* mobile */}
          <div className="max-w-7xl lg:hidden flex flex-row w-full rounded-md shadow-md">
            <div className="w-full h-60 rounded-md overflow-hidden z-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7968.671308033905!2d101.5952437935791!3d3.004047000000014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdb370753b0839%3A0xee4a87ad57805366!2sHilton%20Garden%20Inn%20Puchong!5e0!3m2!1sen!2smy!4v1765771646862!5m2!1sen!2smy"
                width="2000"
                height="600"
                loading="lazy"
                // referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl hidden lg:flex flex-row w-full p-4 ">
        <div className="w-full h-60 rounded-md overflow-hidden z-2 shadow-md rounded-md">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7968.671308033905!2d101.5952437935791!3d3.004047000000014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdb370753b0839%3A0xee4a87ad57805366!2sHilton%20Garden%20Inn%20Puchong!5e0!3m2!1sen!2smy!4v1765771646862!5m2!1sen!2smy"
            width="2000"
            height="600"
            loading="lazy"
            // referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
