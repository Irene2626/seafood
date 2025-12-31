import type { Metadata } from "next";
import EnquiryPage from "./enquiry";

export const metadata: Metadata = {
  title: "Mail Page",
  description: "This is the mail page",
};

export default function Page() {
  return <EnquiryPage />;
}
