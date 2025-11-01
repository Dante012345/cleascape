import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, Calendar, GraduationCap, Trash2, Shirt, CheckCircle, Clock, Shield } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Home",
  description:
    "CleanScape Zimbabwe offers professional cleaning services including move-in/out cleaning, event cleaning, university dorm cleaning, trash removal, and laundry services. Your space, our priority.",
  openGraph: {
    title: "CleanScape Zimbabwe | Your Space, Our Priority",
    description: "Professional cleaning services in Zimbabwe. Excellence in every clean.",
    images: ["/images/team-kitchen-1.jpg"],
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "CleanScape Zimbabwe",
            image: "/images/cleanscape-logo.jpg",
            description:
              "Professional cleaning services in Zimbabwe including move-in/out cleaning, event cleaning, university dorm cleaning, trash removal, and laundry services.",
            address: {
              "@type": "PostalAddress",
              addressCountry: "ZW",
              addressLocality: "Zimbabwe",
            },
            telephone: "+263710434794",
            priceRange: "$$",
            openingHours: "Mo-Su 07:00-19:00",
            url: "https://cleanscape.co.zw",
            sameAs: ["https://wa.me/263710434794"],
            founder: {
              "@type": "Person",
              name: "Ruvarashe Sibanda",
            },
            areaServed: {
              "@type": "Country",
              name: "Zimbabwe",
            },
            serviceType: [
              "Move-In & Move-Out Cleaning",
              "Event Cleaning",
              "University Dorm Cleaning",
              "Trash Removal",
              "Laundry Services",
            ],
          }),
        }}
      />

      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/team-kitchen-1.jpg"
            alt="CleanScape Zimbabwe professional cleaning team in modern kitchen"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-800/70" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-balance">Your Space, Our Priority</h1>
          <p className="text-2xl md:text-3xl mb-12 font-light">Excellence in Every Clean</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-lime-500 text-slate-900 hover:bg-lime-400 text-xl px-12 py-6 h-auto"
            >
              <a href="https://wa.me/263710434794" target="_blank" rel="noopener noreferrer">
                Book Now
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-slate-900 text-xl px-12 py-6 h-auto bg-transparent"
            >
              <Link href="/services">Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">Professional Cleaning Solutions</h2>
          <p className="text-xl md:text-2xl text-slate-600 leading-relaxed">
            Tailored cleaning for homes, dorms, events, and more. Spotless results, every time.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-slate-800 mb-6">Why Choose CleanScape?</h2>
          <p className="text-xl text-center text-slate-600 mb-16 max-w-3xl mx-auto leading-relaxed">
            Professional expertise meets personalized service for exceptional results.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-slate-200 hover:border-lime-500 transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-lime-500 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="text-slate-900" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Quality Guaranteed</h3>
                <p className="text-slate-600 leading-relaxed">
                  Professional equipment and eco-friendly products for exceptional results.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-slate-200 hover:border-lime-500 transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <Clock className="text-lime-500" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Flexible Scheduling</h3>
                <p className="text-slate-600 leading-relaxed">
                  Same-day and emergency services available. We work around your schedule.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-slate-200 hover:border-lime-500 transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-lime-500 rounded-full flex items-center justify-center mb-6">
                  <Shield className="text-slate-900" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Trusted Professionals</h3>
                <p className="text-slate-600 leading-relaxed">
                  Trained, vetted team members. Fully insured and professional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-slate-800 mb-6">Our Services</h2>
          <p className="text-xl text-center text-slate-600 mb-16 max-w-3xl mx-auto leading-relaxed">
            Comprehensive cleaning solutions for every space.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <Card className="hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Home className="text-lime-500" size={40} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Move-In/Out</h3>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-lime-500" size={40} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Events</h3>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-lime-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="text-lime-500" size={40} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">UZ Dorms</h3>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-lime-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="text-slate-900" size={40} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Trash</h3>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shirt className="text-lime-500" size={40} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Laundry</h3>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-slate-800 text-slate-800 hover:bg-slate-800 hover:text-white text-lg px-8 bg-transparent"
            >
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
