"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-lime-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/cleanscape-logo-new.jpg"
              alt="CleanScape Cleaning Service"
              width={80}
              height={80}
              className="rounded-full"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-white hover:text-lime-400 transition-colors font-medium">
              Home
            </Link>
            <Link href="/services" className="text-white hover:text-lime-400 transition-colors font-medium">
              Services
            </Link>
            <Link href="/about" className="text-white hover:text-lime-400 transition-colors font-medium">
              About
            </Link>
            <Link href="/contact" className="text-white hover:text-lime-400 transition-colors font-medium">
              Contact
            </Link>
            <Button asChild className="bg-lime-500 hover:bg-lime-600 text-slate-900 font-semibold">
              <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                Book Now
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-md text-white hover:bg-slate-800">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-lime-500/20">
            <Link
              href="/"
              className="block text-white hover:text-lime-400 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/services"
              className="block text-white hover:text-lime-400 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/about"
              className="block text-white hover:text-lime-400 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block text-white hover:text-lime-400 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Button asChild className="w-full bg-lime-500 hover:bg-lime-600 text-slate-900 font-semibold">
              <a href="https://wa.me/263785899791" target="_blank" rel="noopener noreferrer">
                Book Now
              </a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
