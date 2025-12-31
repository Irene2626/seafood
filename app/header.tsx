"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { IMAGES } from "@/src/assets/images/images";
import { ICONS, SocialIcons } from "@/src/assets/icons/icons";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* ===============================
   CONFIG
================================ */
const TRANSPARENT_ROUTES = ["/", "/about"] as const;

type HeaderMode = "transparent" | "light" | "deep";

type MenuItem = {
  label: string;
  href: string;
  iconDark: StaticImageData;
  iconLight: StaticImageData;
  iconActive: StaticImageData;
};

/* ===============================
   MENU DATA
================================ */
const LEFT_MENU: MenuItem[] = [
  {
    label: "About",
    href: "/about",
    iconDark: ICONS.about,
    iconLight: ICONS.whiteCorporate,
    iconActive: ICONS.activeCorporate,
  },
  {
    label: "Product",
    href: "/product",
    iconDark: ICONS.product,
    iconLight: ICONS.whitefish,
    iconActive: ICONS.activeFish,
  },
];

const RIGHT_MENU: MenuItem[] = [
  {
    label: "Cart",
    href: "/cart",
    iconDark: ICONS.cart,
    iconLight: ICONS.whiteProduct,
    iconActive: ICONS.activeProduct,
  },
  {
    label: "Enquiry",
    href: "/enquiry",
    iconDark: ICONS.mail,
    iconLight: ICONS.whiteMail,
    iconActive: ICONS.activeMail,
  },
];

/* ===============================
   HEADER
================================ */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isTransparentRoute = TRANSPARENT_ROUTES.includes(pathname as any);

  /* ===============================
     SCROLL LOGIC (ONLY WHEN NEEDED)
  ================================ */
  useEffect(() => {
    if (!isTransparentRoute) return;

    const onScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    onScroll(); // sync on mount
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [isTransparentRoute]);

  /* ===============================
     HEADER MODE (SINGLE SOURCE)
  ================================ */
  const headerMode: HeaderMode = !isTransparentRoute
    ? "deep"
    : scrolled
    ? "light"
    : "transparent";

  /* ===============================
     HELPERS
  ================================ */
  const getHeaderClass = () => {
    switch (headerMode) {
      case "transparent":
        return "bg-transparent text-[#ecf6f9]";
      case "light":
        return "bg-[#ECF6F9] shadow-md text-[#113756]";
      case "deep":
      default:
        return "bg-[#ECF6F9] shadow-md text-[#113756]";
    }
  };

  const renderDesktopItem = (item: MenuItem) => {
    const isActive = pathname === item.href;

    const iconSrc = isActive
      ? item.iconActive
      : headerMode === "transparent" || headerMode === "deep"
      ? item.iconLight
      : item.iconDark;

    const textClass = isActive
      ? "text-[#53A6C7]"
      : headerMode === "transparent"
      ? "text-[#ecf6f9]"
      : headerMode === "deep"
      ? "text-[#113756]"
      : "text-[#113756]";

    return (
      <Link
        key={item.label}
        href={item.href}
        className={`flex items-center gap-2 transition-colors duration-300 ${textClass}`}
      >
        <Image src={iconSrc} alt={item.label} width={20} height={20} />
        <span>{item.label}</span>
      </Link>
    );
  };

  /* ===============================
     RENDER
  ================================ */
  return (
    <>
      <header
        className={`
          sticky top-0 z-3
          flex w-full justify-center px-4
          transition-all duration-300   
          ${getHeaderClass()}
        `}
      >
        <div className="flex w-full max-w-5xl items-center py-2 text-[16px]">
          {/* LEFT MENU */}
          <nav className="hidden md:flex w-full justify-between">
            {LEFT_MENU.map(renderDesktopItem)}
          </nav>

          {/* LOGO */}
          <Link
            href="/"
            className="flex w-full items-center justify-start md:justify-center gap-1"
          >
            <Image src={IMAGES.Logo} alt="Logo" className="w-10 md:w-[60px]" />
            <span className="md:hidden text-sm text-[#113756]">
              Seafood Supplies
            </span>
          </Link>

          {/* RIGHT MENU */}
          <nav className="hidden md:flex w-full justify-between">
            {RIGHT_MENU.map(renderDesktopItem)}
          </nav>

          {/* BURGER */}
          <button className="md:hidden ml-auto" onClick={() => setOpen(true)}>
            <Menu
              className={`w-6 h-6 ${
                headerMode === "transparent"
                  ? "text-[#113756] md:text-white"
                  : "text-[#113756]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SLIDE MENU */}
      <div
        className={`fixed top-0 right-0 h-full w-[250px] bg-white shadow-xl z-50 flex flex-col
          transform transition-transform duration-300 md:hidden 
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => setOpen(false)}>
            <X className="w-7 h-7 text-[#113756]" />
          </button>
        </div>
        <div className="flex flex-col flex-1">
          <nav className="flex flex-col gap-2 px-6 mt-4 h-full">
            {[...LEFT_MENU, ...RIGHT_MENU].map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-center gap-3 py-2 rounded-xl
                  transition-all duration-300 border
                  ${
                    isActive
                      ? "bg-[#E6F4FB] border-[#6EC1E4]"
                      : "bg-white border-gray-300"
                  }
                `}
                >
                  <Image src={item.iconDark} alt={item.label} width={22} />
                  <span className="text-[#113756]">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* SOCIAL */}
          <div className="flex flex-col items-center gap-3 mt-auto mb-6">
            <p className="text-[12px] font-bold text-black">Follow Us</p>
            <div className="flex gap-4">
              <Image src={SocialIcons.facebook} alt="fb" className="w-6" />
              <Image src={SocialIcons.instagram} alt="ig" className="w-6" />
              <Image src={SocialIcons.messager} alt="ms" className="w-6" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
