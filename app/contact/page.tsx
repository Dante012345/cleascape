import type { Metadata } from "next"
import ContactClientPage from "./contact-client"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with CleanScape Zimbabwe. Book cleaning services via WhatsApp at +263 7 10434794. Serving Harare and surrounding areas with professional cleaning solutions.",
  keywords: [
    "contact CleanScape",
    "book cleaning service Zimbabwe",
    "WhatsApp cleaning service",
    "cleaning quote Harare",
    "professional cleaners contact",
  ],
  openGraph: {
    title: "Contact CleanScape Zimbabwe | Get a Quote",
    description:
      "Book professional cleaning services via WhatsApp. Fast response, flexible scheduling, serving Harare and surrounding areas.",
    images: ["/images/cleanscape-logo.jpg"],
  },
}

export default function ContactPage() {
  return <ContactClientPage />
}
