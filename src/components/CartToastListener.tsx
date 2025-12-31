"use client";

import { useEffect } from "react";
import { useCart } from "@/src/context/cartContext";
import CartToast from "./CartToast";

export default function CartToastListener() {
  const { lastAddedItem, clearLastAddedItem } = useCart();

  useEffect(() => {
    if (!lastAddedItem) return;

    const t = setTimeout(() => {
      clearLastAddedItem();
    }, 2500);

    return () => clearTimeout(t);
  }, [lastAddedItem, clearLastAddedItem]);

  if (!lastAddedItem) return null;

  return (
    <CartToast
      open={true}
      message={`Added ${lastAddedItem.name} × ${lastAddedItem.qty}`}
      onClose={clearLastAddedItem}
    />
  );
}
