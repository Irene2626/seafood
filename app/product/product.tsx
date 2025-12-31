"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import { productList } from "@/src/data/app-data";
import Image, { StaticImageData } from "next/image";
import { IMAGES } from "@/src/assets/images/images";
import { OtherIcons } from "@/src/assets/icons/icons";
import { useCart } from "@/src/context/cartContext";

type Product = {
  name: string;
  desc: string;
  price: string;
  unit: string;
  category: string;
  image1: StaticImageData;
  image2: StaticImageData | string;
  image3: StaticImageData | string;
};

export default function ProductPage() {
  const [activeFilter, setActiveFilter] = useState(0);
  const [page, setPage] = useState(1);

  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [mainImage, setMainImage] = useState<StaticImageData | null>(null);

  const [search, setSearch] = useState("");

  // const [expandSearch, setExpandSearch] = useState(false);

  const { addItem } = useCart();

  const filters = ["All", "Frozen", "Fresh"];

  const [qty, setQty] = useState(1);

  // Dummy data
  // const products = Array.from({ length: 24 }).map((_, i) => ({
  //   name: `Product ${i + 1}`,
  //   desc: "Item description",
  //   price: (10 + i).toFixed(2),
  // }));
  const products = productList;

  // FILTER LOGIC
  const filteredProducts = products.filter((p) => {
    // 1️⃣ 分类是否匹配
    const matchCategory =
      activeFilter === 0 || p.category === filters[activeFilter];

    // 2️⃣ 名字是否匹配搜索
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  const itemsPerPage = 12;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const startIndex = (page - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setMainImage(product.image1);
    setQty(1);
    setOpen(true);
  };
  const searchRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="w-full flex flex-col items-center py-6 px-4 bg-[#ECF6F9] ">
      {/* FILTERS */}
      <div className="flex flex-col md:flex-row gap-4 max-w-7xl w-full flex-9/12">
        <div className="flex flex-row gap-4 w-full">
          {filters.map((label, index) => {
            const isActive = activeFilter === index;
            return (
              <Button
                key={index}
                className={
                  isActive
                    ? "bg-[#EA602E] text-white hover:bg-[#d75322] cursor-pointer"
                    : "bg-[#FDFDFD] text-[#113756] hover:bg-[#d8dfe7] cursor-pointer"
                }
                onClick={() => setActiveFilter(index)}
              >
                {label}
              </Button>
            );
          })}
        </div>
        <div className="flex flex-row justify-end text-black text-nowrap lg:min-w-2xs flex-3/12 ">
          <div
            ref={searchRef}
            className="bg-[#F5FCFE] border border-[#B0C9D3] px-4 py-1 rounded-full
                      flex flex-row items-center
                      transition-all duration-300  w-full"
          >
            <Image
              src={OtherIcons.Search}
              alt="search"
              className="inline w-4 h-4 mr-2"
            />
            <input
              type="text"
              placeholder="Search product"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="bg-transparent text-sm focus:outline-none py-1 md:inline md:w-9/12"
            />
          </div>
        </div>
      </div>

      {/* PRODUCT GRID */}
      {currentProducts.length === 0 ? (
        <div className="w-full max-w-7xl py-12 flex flex-col items-center text-center text-[#113756]">
          <Image
            src={OtherIcons.Search}
            alt="no result"
            className="w-10 h-10 mb-4 opacity-60"
          />
          <p className="text-lg font-semibold">No products found</p>
          <p className="text-sm text-gray-500 mt-1">
            Try a different keyword or filter
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 max-w-7xl w-full py-6">
          {currentProducts.map((p, i) => (
            <Card
              key={i}
              onClick={() => openModal(p)}
              className="w-full py-0 cursor-pointer hover:shadow-md"
            >
              <CardContent className="p-0">
                <div className="aspect-square bg-gray-50 mb-2 flex items-center justify-center text-muted-foreground text-xs rounded-t-xl">
                  <Image src={p.image1} alt={p.name} />
                </div>

                <div className="flex flex-row justify-between pb-2">
                  <div className="flex flex-col items-start gap-1">
                    <CardTitle className="text-[12px] sm:text-sm px-2 font-regular text-[#113756]">
                      {p.name}
                    </CardTitle>
                    <CardDescription className="text-[10px] sm:text-xs px-2 text-[#7D7B7B]">
                      {p.desc}
                    </CardDescription>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <CardDescription className="text-[10px] sm:text-xs px-2 text-[#7D7B7B]">
                      RM
                    </CardDescription>
                    <CardTitle className="text-sm sm:text-lg px-2 font-regular text-[#113756]">
                      {p.price}
                    </CardTitle>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="text-[#5a5959] py-4">
          <Pagination>
            <PaginationContent>
              {/* Prev */}
              <PaginationItem>
                <PaginationPrevious
                  className={`transition rounded-md ${
                    page === 1
                      ? "pointer-events-none opacity-30"
                      : "cursor-pointer hover:bg-[#EA602E] hover:text-white"
                  }`}
                  onClick={() => page > 1 && setPage(page - 1)}
                />
              </PaginationItem>

              {/* Page Numbers */}
              {Array.from({ length: totalPages }).map((_, i) => (
                <PaginationItem key={i}>
                  <PaginationLink
                    onClick={() => setPage(i + 1)}
                    className={
                      page === i + 1
                        ? "bg-[#EA602E] text-white hover:bg-[#d75322]"
                        : "bg-[#FDFDFD] text-[#113756] hover:bg-[#d8dfe7]"
                    }
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}

              {/* Next */}
              <PaginationItem>
                <PaginationNext
                  className={`transition rounded-md ${
                    page === totalPages
                      ? "pointer-events-none opacity-30"
                      : "cursor-pointer hover:bg-[#EA602E] hover:text-white"
                  }`}
                  onClick={() => page < totalPages && setPage(page + 1)}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}

      {/* PRODUCT MODAL */}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full  sm:h-fit bg-[#113756] border-none text-white sm:max-w-2xl">
          <DialogClose className="absolute right-4 top-2  cursor-pointer text-gray-500 hover:text-black-700 hover:scale-105 transition-transform active:border-none ">
            ✕
          </DialogClose>

          {selectedProduct && (
            <>
              {/* Build imageList safely */}
              {(() => {
                const imgs = [
                  selectedProduct.image1,
                  selectedProduct.image2,
                  selectedProduct.image3,
                ].filter(Boolean);
                return (
                  <div className="flex flex-col gap-4">
                    {/* TITLE */}
                    <h2 className="text-xl font-semibold text-center">
                      {selectedProduct.name}
                    </h2>

                    {/* MAIN FLEX */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* LEFT: Dynamic small images */}
                      <div className="hidden sm:flex flex-col gap-3 h-16 sm:h-full sm:w-28">
                        {imgs.map((img, index) => (
                          <div
                            key={index}
                            onClick={() => setMainImage(img as StaticImageData)}
                            className={`aspect-square rounded-xl bg-gray-200 flex items-center justify-center cursor-pointer overflow-hidden border-2 ${
                              mainImage === img
                                ? "border-[#EA602E]"
                                : "border-transparent"
                            }`}
                          >
                            <Image
                              src={img}
                              alt={`thumb-${index}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>

                      {/* MIDDLE: MAIN IMAGE */}
                      <div className="w-full">
                        <div className="aspect-square rounded-xl bg-gray-200 flex items-center justify-center text-xs">
                          <Image
                            src={mainImage || selectedProduct.image1}
                            alt="main-image"
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>
                      </div>
                      <div className="flex flex-row sm:hidden gap-3 h-16 sm:w-28">
                        {imgs.map((img, index) => (
                          <div
                            key={index}
                            onClick={() => setMainImage(img as StaticImageData)}
                            className={`aspect-square rounded-xl bg-gray-200 flex items-center justify-center cursor-pointer overflow-hidden border-2 ${
                              mainImage === img
                                ? "border-[#EA602E]"
                                : "border-transparent"
                            }`}
                          >
                            <Image
                              src={img}
                              alt={`thumb-${index}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>

                      {/* RIGHT: Product Details */}
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-row sm:flex-col justify-between h-full  w-full sm:w-40">
                          <div className="flex flex-col">
                            <div className="text-sm mb-2">
                              Product Description
                            </div>
                            <div className="text-gray-500 text-xs">
                              {selectedProduct.desc}
                            </div>
                          </div>

                          <div className="flex flex-col justify-stretch items-center gap-3">
                            <div className="flex flex-row gap-1 items-center">
                              <p className="text-lg font-bold">
                                RM {selectedProduct.price}
                              </p>
                              <p className="text-[12px]">
                                {selectedProduct.unit}
                              </p>
                            </div>

                            <div className="flex flex-row justify-center items-center gap-2 text-sm">
                              <button
                                onClick={() =>
                                  setQty((q) => Math.max(1, q - 1))
                                }
                                className="w-8 h-8 rounded border-0 flex items-center justify-center cursor-pointer"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                min={1}
                                value={qty}
                                onChange={(e) => {
                                  const value = parseInt(e.target.value, 10);
                                  if (!Number.isNaN(value)) {
                                    setQty(Math.max(1, value));
                                  }
                                }}
                                onBlur={() => {
                                  if (!qty || qty < 1) setQty(1);
                                }}
                                className="w-14 h-8 text-center border rounded focus:outline-none focus:ring-2 focus:ring-[#EA602E]"
                              />

                              <button
                                onClick={() => setQty((q) => q + 1)}
                                className="w-8 h-8 rounded border-0 flex items-center justify-center cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                            <div className="sm:flex hidden">
                              Total: RM {Number(selectedProduct.price) * qty}
                            </div>
                            <Button
                              className="bg-[#EA602E] text-white text-[14px] hover:bg-[#d75322] cursor-pointer hidden sm:flex"
                              onClick={() => {
                                if (!selectedProduct) return;

                                addItem({
                                  id: selectedProduct.name, // ⚠️ 建议以后用真正 productId
                                  name: selectedProduct.name,
                                  price: Number(selectedProduct.price),
                                  quantity: qty,
                                });

                                setOpen(false); // 可选：加入后关闭 modal
                              }}
                            >
                              <Image
                                src={IMAGES.Phone}
                                alt="phone"
                                className="inline w-4 h-4 mr-1"
                              />
                              add to your meal
                            </Button>
                          </div>
                        </div>
                        {/* mobile */}
                        <div className="sm:hidden flex flex-col justify-stretch items-center gap-2 ">
                          <div>
                            Total: RM {Number(selectedProduct.price) * qty}
                          </div>
                          <Button
                            className="bg-[#EA602E] text-white text-[16px] hover:bg-[#d75322] cursor-pointer w-full sm:hidden flex"
                            onClick={() => {
                              if (!selectedProduct) return;

                              addItem({
                                id: selectedProduct.name, // ⚠️ 建议以后用真正 productId
                                name: selectedProduct.name,
                                price: Number(selectedProduct.price),
                                quantity: qty,
                              });

                              setOpen(false); // 可选：加入后关闭 modal
                            }}
                          >
                            <Image
                              src={IMAGES.Phone}
                              alt="phone"
                              className="inline w-4 h-4 mr-1"
                            />
                            add to your meal
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
