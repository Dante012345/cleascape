import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Ruvarashe Sibanda, founder of CleanScape Zimbabwe. Learn about our professional cleaning team and commitment to excellence in cleaning services across Zimbabwe.",
  openGraph: {
    title: "About CleanScape Zimbabwe | Our Story",
    description:
      "Founded by Ruvarashe Sibanda, CleanScape delivers professional cleaning services with a commitment to excellence.",
    images: ["/images/founder-professional.jpg"],
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "CleanScape Zimbabwe",
            founder: {
              "@type": "Person",
              name: "Ruvarashe Sibanda",
              jobTitle: "Founder & CEO",
            },
            description: "Professional cleaning services in Zimbabwe",
            url: "https://cleanscape.co.zw",
            telephone: "+263710434794",
          }),
        }}
      />

      <section className="bg-slate-800 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6">About Us</h1>
          <p className="text-2xl font-light">Excellence in Cleaning</p>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center text-slate-800">Our Founder</h2>

          <Card className="overflow-hidden shadow-2xl">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-[600px]">
                  <img
                    src="/images/founder-professional.jpg"
                    alt="Ruvarashe Sibanda, Founder of CleanScape"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-12 flex flex-col justify-center bg-gray-50">
                  <h3 className="text-3xl font-bold text-slate-800 mb-2">Ruvarashe Sibanda</h3>
                  <p className="text-lime-600 font-medium text-xl mb-8">Founder & CEO</p>

                  <p className="text-xl text-gray-700 leading-relaxed mb-6">
                    "From passion to purpose, I'm redefining the art of clean living- one room at a time."
                  </p>

                  <p className="text-lg text-gray-600 leading-relaxed">
                    Every space we clean, every client we serve—it's about building trust and creating environments
                    where people thrive.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 px-4 bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center text-white">Our Team</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img src="/images/team-kitchen-1.jpg" alt="CleanScape team" className="w-full h-full object-cover" />
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img src="/images/team-kitchen-2.jpg" alt="CleanScape team" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-2xl text-white/90 mb-8">Professional • Reliable • Trusted</p>
            <Button asChild size="lg" className="bg-lime-500 text-slate-900 hover:bg-lime-400 text-lg px-8">
              <Link href="/contact">Work With Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
