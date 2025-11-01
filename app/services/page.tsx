import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, Calendar, GraduationCap, Trash2, Shirt, CheckCircle, Bug, Building2 } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Professional cleaning services in Zimbabwe: Move-in/out cleaning, event cleaning, University of Zimbabwe dorm cleaning with student discounts, trash removal, laundry, pest control, and commercial cleaning.",
  keywords: [
    "move in cleaning Zimbabwe",
    "move out cleaning",
    "event cleaning services",
    "University of Zimbabwe cleaning",
    "UZ dorm cleaning",
    "student cleaning discounts",
    "trash removal",
    "laundry services Zimbabwe",
    "pest control Zimbabwe",
    "commercial cleaning",
    "affordable cleaning",
  ],
  openGraph: {
    title: "CleanScape Services | Professional Cleaning Solutions",
    description:
      "Move-in/out cleaning, events, University of Zimbabwe dorm cleaning, trash removal, laundry, pest control, and commercial cleaning. Special student rates available.",
    images: ["/images/team-kitchen-1.jpg"],
  },
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Cleaning Service",
            provider: {
              "@type": "LocalBusiness",
              name: "CleanScape Zimbabwe",
            },
            areaServed: {
              "@type": "Country",
              name: "Zimbabwe",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Cleaning Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Move-In & Move-Out Cleaning",
                    description: "Deep cleaning services for seamless property transitions",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Event Cleaning",
                    description: "Before and after event cleaning services",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "University Dorm Cleaning",
                    description: "Specialized cleaning for University of Zimbabwe students with special discounts",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Trash Removal",
                    description: "Regular waste removal service",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Laundry Services",
                    description: "Professional laundry and clothes washing at affordable prices",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Pest Control",
                    description: "Professional pest control services to keep your home or business pest-free",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Commercial Cleaning",
                    description: "Professional cleaning services for offices, retail spaces, and commercial buildings",
                  },
                },
              ],
            },
          }),
        }}
      />

      <section className="bg-slate-800 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6">Services</h1>
          <p className="text-2xl font-light">Professional cleaning across Harare</p>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Move-In/Out */}
          <Card className="overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-96">
                <img
                  src="/images/move-in-cleaning-service.jpg"
                  alt="Move-in cleaning service"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-12 flex flex-col justify-center">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <Home className="text-lime-500" size={40} />
                </div>
                <h2 className="text-4xl font-bold text-slate-800 mb-4">Move-In & Move-Out Cleaning</h2>
                <p className="text-xl text-gray-600 mb-6">
                  Deep cleaning services for seamless property transitions. Perfect for landlords, tenants, and property
                  managers across Harare.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Complete deep cleaning of all rooms</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Kitchen and bathroom sanitization</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Window and floor cleaning</span>
                  </li>
                </ul>
                <Button asChild className="bg-slate-800 hover:bg-slate-700 w-fit text-lg px-8">
                  <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                    Book Now
                  </a>
                </Button>
              </CardContent>
            </div>
          </Card>

          {/* Events */}
          <Card className="overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2 gap-0">
              <CardContent className="p-12 flex flex-col justify-center order-2 md:order-1">
                <div className="w-20 h-20 bg-lime-500 rounded-full flex items-center justify-center mb-6">
                  <Calendar className="text-slate-900" size={40} />
                </div>
                <h2 className="text-4xl font-bold text-slate-800 mb-4">Before & After Events Cleaning</h2>
                <p className="text-xl text-gray-600 mb-6">
                  Focus on your guests while we handle the cleanup. From weddings to corporate events, we ensure your
                  venue is spotless before and after.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Pre-event venue preparation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Post-event thorough cleanup</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Flexible scheduling for any event size</span>
                  </li>
                </ul>
                <Button asChild className="bg-lime-500 hover:bg-lime-400 text-slate-900 w-fit text-lg px-8">
                  <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                    Book Now
                  </a>
                </Button>
              </CardContent>
              <div className="relative h-96 order-1 md:order-2">
                <img
                  src="/images/african-event-celebration.jpg"
                  alt="Event cleaning service"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-96">
                <img
                  src="/images/african-student-dorm-room.jpg"
                  alt="University dorm cleaning"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-12 flex flex-col justify-center">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <GraduationCap className="text-lime-500" size={40} />
                </div>
                <h2 className="text-4xl font-bold text-slate-800 mb-4">University of Zimbabwe Dorm Cleaning</h2>
                <p className="text-xl text-gray-600 mb-6">
                  Specialized cleaning services for University of Zimbabwe students. We understand student life and
                  offer affordable rates for dorm rooms, shared spaces, and student apartments.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Special student discounts for UZ students</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Flexible scheduling around class times</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Deep cleaning for exam periods and semester ends</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Group rates for shared accommodations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Regular weekly or monthly cleaning packages</span>
                  </li>
                </ul>
                <Button asChild className="bg-slate-800 hover:bg-slate-700 w-fit text-lg px-8">
                  <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                    Book Student Rate
                  </a>
                </Button>
              </CardContent>
            </div>
          </Card>

          {/* Trash */}
          <Card className="overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2 gap-0">
              <CardContent className="p-12 flex flex-col justify-center order-2 md:order-1">
                <div className="w-20 h-20 bg-lime-500 rounded-full flex items-center justify-center mb-6">
                  <Trash2 className="text-slate-900" size={40} />
                </div>
                <h2 className="text-4xl font-bold text-slate-800 mb-4">Trash Take-Out Services</h2>
                <p className="text-xl text-gray-600 mb-6">
                  Regular waste removal service for homes, offices, and student accommodations. We ensure your space
                  stays clean and hygienic.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Daily, weekly, or custom schedules</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Proper waste disposal and recycling</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Affordable monthly packages</span>
                  </li>
                </ul>
                <Button asChild className="bg-lime-500 hover:bg-lime-400 text-slate-900 w-fit text-lg px-8">
                  <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                    Book Now
                  </a>
                </Button>
              </CardContent>
              <div className="relative h-96 order-1 md:order-2">
                <img
                  src="/images/trash-bags-hands.jpg"
                  alt="Trash removal service"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Card>

          {/* Laundry */}
          <Card className="overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-96">
                <img src="/images/washing-machine.jpg" alt="Laundry service" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-12 flex flex-col justify-center">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <Shirt className="text-lime-500" size={40} />
                </div>
                <h2 className="text-4xl font-bold text-slate-800 mb-4">Laundry & Clothes Washing</h2>
                <p className="text-xl text-gray-600 mb-6">
                  Professional laundry services at very affordable prices. Perfect for busy professionals, students, and
                  families across Harare.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Wash, dry, and fold services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Special care for delicate fabrics</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Same-day service available</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Very low prices for students</span>
                  </li>
                </ul>
                <Button asChild className="bg-slate-800 hover:bg-slate-700 w-fit text-lg px-8">
                  <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                    Book Now
                  </a>
                </Button>
              </CardContent>
            </div>
          </Card>

          {/* Pest Control */}
          <Card className="overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-96">
                <img
                  src="/professional-pest-control-service-in-african-home.jpg"
                  alt="Pest control service"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-12 flex flex-col justify-center">
                <div className="w-20 h-20 bg-lime-500 rounded-full flex items-center justify-center mb-6">
                  <Bug className="text-slate-900" size={40} />
                </div>
                <h2 className="text-4xl font-bold text-slate-800 mb-4">Pest Control</h2>
                <p className="text-xl text-gray-600 mb-6">
                  Professional pest control services to keep your home or business pest-free. Safe, effective treatments
                  for all types of pests.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Termite treatment and prevention</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Rodent control and removal</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Insect extermination (cockroaches, ants, bedbugs)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Safe, eco-friendly treatments</span>
                  </li>
                </ul>
                <Button asChild className="bg-lime-500 hover:bg-lime-400 text-slate-900 w-fit text-lg px-8">
                  <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                    Book Now
                  </a>
                </Button>
              </CardContent>
            </div>
          </Card>

          {/* Commercial Cleaning */}
          <Card className="overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2 gap-0">
              <CardContent className="p-12 flex flex-col justify-center order-2 md:order-1">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <Building2 className="text-lime-500" size={40} />
                </div>
                <h2 className="text-4xl font-bold text-slate-800 mb-4">Commercial Cleaning</h2>
                <p className="text-xl text-gray-600 mb-6">
                  Professional cleaning services for offices, retail spaces, and commercial buildings. Keep your
                  business environment clean and professional.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Office and workspace cleaning</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Retail and shop cleaning</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Daily, weekly, or monthly contracts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">After-hours cleaning available</span>
                  </li>
                </ul>
                <Button asChild className="bg-slate-800 hover:bg-slate-700 w-fit text-lg px-8">
                  <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                    Get Quote
                  </a>
                </Button>
              </CardContent>
              <div className="relative h-96 order-1 md:order-2">
                <img
                  src="/professional-commercial-office-cleaning-in-zimbabw.jpg"
                  alt="Commercial cleaning service"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 px-4 bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-white mb-16">Our Professional Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img src="/images/team-kitchen-1.jpg" alt="CleanScape team" className="w-full h-full object-cover" />
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/team-kitchen-2.jpg"
                alt="CleanScape team at work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-white text-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Ready to Book?</h2>
          <Button asChild size="lg" className="bg-lime-500 text-slate-900 hover:bg-lime-400 text-xl px-12 py-6 h-auto">
            <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </div>
  )
}
