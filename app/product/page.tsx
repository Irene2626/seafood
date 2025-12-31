import type { Metadata } from "next";
import ProductPage from "./product";

export const metadata: Metadata = {
  title: "Product Page",
  description: "This is the product page",
};

export default function Page() {
  return <ProductPage />;
}
