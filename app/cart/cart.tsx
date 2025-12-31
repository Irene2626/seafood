"use client";

import Image from "next/image";
import { OtherIcons } from "@/src/assets/icons/icons";
import { useCart } from "@/src/context/cartContext";
import { jsPDF } from "jspdf";
import { EmptyCartImage, HotDealsImages } from "@/src/assets/images/images";
import HotDealsSlider from "@/components/ui/hotdealsSlider";
import { deals } from "@/src/data/app-data";
import { useRouter } from "next/navigation";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeItem, setQty } = useCart();

  const router = useRouter();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const doc = new jsPDF({ unit: "mm", format: "a4" });

    const marginX = 15;
    let y = 20;

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Meal Order Summary", 105, y, { align: "center" });
    y += 12;

    doc.setDrawColor(200);
    doc.line(marginX, y, 195, y);
    y += 8;

    // Table header
    doc.setFontSize(11);
    doc.text("No", marginX, y);
    doc.text("Item", marginX + 15, y);
    doc.text("Qty", 140, y, { align: "right" });
    doc.text("Price", 180, y, { align: "right" });

    y += 6;
    doc.line(marginX, y, 195, y);
    y += 6;

    // Rows
    doc.setFont("helvetica", "normal");

    cart.forEach((item, index) => {
      doc.text(String(index + 1), marginX, y);
      doc.text(item.name, marginX + 15, y);
      doc.text(String(item.quantity), 140, y, { align: "right" });
      doc.text(`RM ${(item.price * item.quantity).toFixed(2)}`, 180, y, {
        align: "right",
      });
      y += 7;
    });

    // Total box

    // add separator line
    y += 3;
    doc.setDrawColor(180);
    doc.line(marginX, y, 195, y);
    y += 6;
    // doc.setDrawColor(234, 96, 46);
    // doc.rect(120, y, 75, 12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Total Quantity:", 120, y, { align: "right" });
    doc.text(String(totalQty), 140, y, { align: "right" });

    doc.text(`Total: RM ${total.toFixed(2)}`, 190, y, {
      align: "right",
    });

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text("Thank you for your order", 105, 290, { align: "center" });

    const blobUrl = doc.output("bloburl");
    window.open(blobUrl, "_blank");
  };

  return (
    <div className="w-full flex justify-center py-6   bg-[#ECF6F9]">
      <div className="w-full max-w-7xl text-black">
        {/* Items */}
        {cart.length === 0 ? (
          <div className="flex flex-col my-6 gap-6 pl-4 ">
            <div className="flex flex-col">
              <Image
                src={EmptyCartImage.emptyCart}
                alt="Empty Cart"
                className="mx-auto w-60 h-60"
              />

              <p className=" text-center text-gray-800 text-xl font-bold">
                Your cart is empty
              </p>
              <p className=" text-center text-gray-500 text-sm font-light ">
                Haven&apos;t decided your meal list yet?
              </p>
            </div>
            <div className="flex flex-col">
              <div className="flex flex-row items-center gap-2 cursor-pointer">
                <h2
                  className="xl:text-xl md:text-lg text-[16px] font-semibold text-[#113756] "
                  onClick={() => router.push("product")}
                >
                  Explore more deals
                </h2>
                <Image
                  src={OtherIcons.narrowright}
                  alt="narrow"
                  className="w-5 h-5"
                  onClick={() => router.push("product")}
                />
              </div>
              <HotDealsSlider
                data={deals}
                renderItem={(item, i) => (
                  <div
                    key={i}
                    className="xl:min-w-[320px] min-w-[220px] max-w-[320px]  flex flex-col border border-[#4B4B4B] rounded-2xl overflow-hidden text-black cursor-pointer hover:scale-105 hover:shadow-md transition-all"
                  >
                    <div className="relative">
                      <Image
                        src={item.image}
                        alt={item.name}
                        className="h-28 sm:h-38 xl:h-52"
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

                    <div className="bg-[#E2F0FB] text-[#113756] text-left py-2 px-2">
                      {item.name}
                    </div>
                  </div>
                )}
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6 p-4">
            <h1 className="text-xl font-bold mb-4 ">Your meal list</h1>
            <div className="hidden md:flex flex-col text-[#113756]  ">
              <div className="flex flex-row justify-between gap-4 font-semibold border-b pb-2 text-[10px] sm:text-[14px]">
                <div className="flex flex-row gap-3 ">
                  <div className="w-5">No</div>
                  <div className="col-span-2">Product Name</div>
                </div>
                <div className="flex flex-row gap-12">
                  <div className="text-center w-24">Quantity</div>
                  <div className="text-right w-24">Price (RM)</div>
                  <div className="text-center w-24">Action</div>
                </div>
              </div>
              {cart.map((item, index) => (
                <div
                  key={item.id}
                  className="flex flex-row justify-between gap-4 items-center py-3 border-b text-[12px] sm:text-[16px]"
                >
                  <div className="flex flex-row gap-3">
                    <div className="text-[14px] w-5">{index + 1}</div>

                    <div className="col-span-2 text-[14px] truncate">
                      {item.name}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex flex-row gap-12 text-[#113756]">
                    <div className="flex items-center justify-center gap-2 sm:gap-2 text-[14px] w-24">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="px-1 border-0 rounded cursor-pointer"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          if (!Number.isNaN(value)) {
                            setQty(item.id, value);
                          }
                        }}
                        className="
                          w-10 lg:w-14 text-center
                          border rounded
                          focus:outline-none focus:ring-2 focus:ring-[#EA602E]
                        "
                      />
                      {/* <span>{item.quantity}</span> */}
                      <button
                        onClick={() => increaseQty(item.id)}
                        className="px-1 border-0 rounded cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right font-medium w-24 text-[14px]">
                      {(item.price * item.quantity).toFixed(2)}
                    </div>

                    {/* Remove */}
                    <div className="flex justify-center w-24">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:underline cursor-pointer"
                      >
                        <Image
                          src={OtherIcons.trash}
                          alt="Remove"
                          width={18}
                          height={18}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* mobile */}
            <div className="md:hidden flex flex-col ">
              <div className="flex flex-row justify-between gap-4 font-semibold border-b pb-2 text-[10px] sm:text-[14px]">
                <div className="flex flex-row gap-1 sm:gap-3 col-span-6">
                  <div className="w-5 hidden sm:flex">No</div>
                  <div className="col-span-2 whitespace-nowrap">
                    Product Name
                  </div>
                </div>
                <div className="flex flex-row gap-4 col-end-6">
                  <div className="text-center w-13 sm:w-16">Quantity</div>
                  <div className="text-right whitespace-nowrap w-15 sm:w-16">
                    Price (RM)
                  </div>
                  <div className="text-center w-15 sm:w-16">Action</div>
                </div>
              </div>
              {cart.map((item, index) => (
                <div
                  key={item.id}
                  className="flex flex-row justify-between gap-4 items-center py-3 border-b text-[12px] sm:text-[16px]"
                >
                  <div className="flex flex-row gap-1 sm:gap-3">
                    <div className="text-[12px] w-5 whitespace-nowrap hidden sm:flex">
                      {index + 1}
                    </div>

                    <div className="sm:col-span-2 w-full text-[12px]">
                      {item.name}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex flex-row gap-4 col-end-6">
                    <div className="flex items-center justify-center gap-1 sm:gap-2 text-[12px] w-13 sm:w-16 ">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="px-1 border-0 rounded cursor-pointer"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          if (!Number.isNaN(value)) {
                            setQty(item.id, value);
                          }
                        }}
                        className="
                          w-10 lg:w-14 text-center
                          border rounded
                          focus:outline-none focus:ring-2 focus:ring-[#EA602E]
                        "
                      />
                      {/* <span>{item.quantity}</span> */}
                      <button
                        onClick={() => increaseQty(item.id)}
                        className="px-1 border-0 rounded cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right font-medium w-15 sm:w-16 text-[12px]">
                      {(item.price * item.quantity).toFixed(2)}
                    </div>

                    {/* Remove */}
                    <div className="flex justify-center w-15 sm:w-16">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:underline cursor-pointer"
                      >
                        <Image
                          src={OtherIcons.trash}
                          alt="Remove"
                          width={18}
                          height={18}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        {cart.length > 0 && (
          <div className="flex flex-col items-end mt-6 gap-3 p-4">
            <div className="flex flex-row justify-center items-center  gap-4">
              <p className="text-[12px] text-[#113756]">Total :</p>
              <div className="text-[18px] text-xl font-semibold border rounded-sm border-gray-300 px-2 text-[#53A6C7]">
                RM {total.toFixed(2)}
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="bg-[#EA602E] text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-[#cf4e23] text-[16px]"
            >
              Checkout ({totalQty})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
