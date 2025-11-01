"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"

export default function ContactClientPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    location: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Create WhatsApp message
    const message = `Hello CleanScape! I'd like to book a cleaning service.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Location: ${formData.location}
Message: ${formData.message}`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/263785899791?text=${encodedMessage}`

    // Open WhatsApp
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#2F4F4F] to-[#607B8B] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 text-balance">Get in Touch</h1>
          <p className="text-xl text-balance">Let's Make Your Space Shine!</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-[#2F4F4F] mb-6">Request a Quote</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+263 7XX XXX XXX"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="service">Service Needed *</Label>
                      <Select
                        required
                        value={formData.service}
                        onValueChange={(value) => setFormData({ ...formData, service: value })}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="move-in-out">Move-In & Move-Out Cleaning</SelectItem>
                          <SelectItem value="events">Before & After Events Cleaning</SelectItem>
                          <SelectItem value="dorm">Dorm & Room Cleaning</SelectItem>
                          <SelectItem value="trash">Trash Take-Out</SelectItem>
                          <SelectItem value="laundry">Laundry Services</SelectItem>
                          <SelectItem value="other">Other / Not Sure</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="location">Location *</Label>
                      <Input
                        id="location"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g., Avondale, Harare"
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Additional Details</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us more about your cleaning needs..."
                        rows={4}
                        className="mt-2"
                      />
                    </div>

                    <Button type="submit" className="w-full bg-[#2F4F4F] hover:bg-[#2F4F4F]/90 text-lg py-6">
                      <MessageCircle className="mr-2" size={20} />
                      Send via WhatsApp
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-[#2F4F4F] mb-6">Contact Information</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  Have questions or need immediate assistance? Reach out to us through any of the following channels.
                  We're here to help make your space sparkle!
                </p>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#2F4F4F] rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-[#2F4F4F] mb-1">Phone / WhatsApp</h3>
                      <a
                        href="https://wa.me/263785899791"
                        className="text-gray-700 hover:text-[#2F4F4F] transition-colors"
                      >
                        0785899791
                      </a>
                      <p className="text-sm text-gray-500 mt-1">Click to chat on WhatsApp</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#607B8B] rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-[#2F4F4F] mb-1">Email</h3>
                      <a
                        href="mailto:info@cleanscape.co.zw"
                        className="text-gray-700 hover:text-[#2F4F4F] transition-colors"
                      >
                        info@cleanscape.co.zw
                      </a>
                      <p className="text-sm text-gray-500 mt-1">We'll respond within 24 hours</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#2F4F4F] rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-[#2F4F4F] mb-1">Service Area</h3>
                      <p className="text-gray-700">Harare CBD & Surrounding Areas</p>
                      <p className="text-sm text-gray-500 mt-1">Within 50 km radius</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#607B8B] rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-[#2F4F4F] mb-1">Business Hours</h3>
                      <div className="text-gray-700 space-y-1">
                        <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                        <p>Saturday: 9:00 AM - 4:00 PM</p>
                        <p>Sunday: By Appointment</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick WhatsApp Button */}
              <Card className="bg-[#25D366] text-white">
                <CardContent className="p-6">
                  <div className="text-center">
                    <MessageCircle className="mx-auto mb-3" size={40} />
                    <h3 className="font-semibold text-xl mb-2">Prefer to Chat?</h3>
                    <p className="mb-4">Get instant responses on WhatsApp</p>
                    <Button
                      asChild
                      variant="secondary"
                      className="bg-white text-[#25D366] hover:bg-gray-100 font-semibold"
                    >
                      <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                        Start WhatsApp Chat
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-[#2F4F4F] mb-8">Our Service Area</h2>
          <div className="bg-gray-200 rounded-lg overflow-hidden h-[400px] flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin className="mx-auto mb-4 text-[#2F4F4F]" size={48} />
              <h3 className="text-2xl font-semibold text-[#2F4F4F] mb-2">Serving Greater Harare</h3>
              <p className="text-gray-700 max-w-2xl mx-auto leading-relaxed">
                We provide professional cleaning services within 50 km of Harare CBD, including Avondale, Borrowdale,
                Mount Pleasant, Highlands, Greendale, Marlborough, Mabelreign, Warren Park, Hatfield, Eastlea, and
                surrounding areas.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
