import type { Metadata } from "next";

import { ContactPage } from "@/components/pages/contact-page";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Direct contact for Gastón Gonzalez: email, GitHub, LinkedIn, and a protected message form.",
  path: "/contact",
});

export default function ContactRoutePage() {
  return <ContactPage />;
}
