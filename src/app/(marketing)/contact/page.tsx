import type { Metadata } from "next";

import { ContactPage } from "@/components/pages/contact-page";
import { contactContent } from "@/content/contact";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: contactContent.meta.title,
  description: contactContent.meta.description,
  path: "/contact",
});

export default function ContactRoutePage() {
  return <ContactPage />;
}
