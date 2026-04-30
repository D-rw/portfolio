import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with D.RW — available for full-time roles, consulting, and project work.",
};

export default function ContactPage() {
  return <ContactContent />;
}
