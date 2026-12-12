import type { Metadata } from "next";
import { ContactPageView } from "@/components/pages/contact-page-view";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Submit your plant heat source, pressure limits, and process constraints for a Boomtec industrial machinery route assessment.",
};

export default function ContactPage() {
  return <ContactPageView />;
}
