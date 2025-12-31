import type { Metadata } from "next";
import AboutPage from "./about";

export const metadata: Metadata = {
  title: "About Page",
  description: "This is the about page",
};

export default function Page() {
  return <AboutPage />;
}
