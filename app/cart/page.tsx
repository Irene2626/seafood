import type { Metadata } from "next";
import CartPage from "./cart";

export const metadata: Metadata = {
  title: "Cart Page",
  description: "This is the cart page",
};

export default function Page() {
  return <CartPage />;
}
