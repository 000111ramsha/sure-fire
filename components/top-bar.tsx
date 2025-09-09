"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Phone, Shield } from "lucide-react"

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Why SureFire", href: "/why-surefire" },
  { name: "Fixed Pricing", href: "/pricing" },
  { name: "Book a Visit", href: "/book" },
]

export function TopBar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="sticky top-0 z-50 w-full bg-white border-b border-green-100">
      {/* Main Navigation Bar */}
      <div className="bg-white px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-green-600 text-white p-2 rounded-lg">
                <div className="w-6 h-6 flex items-center justify-center font-bold text-lg">SF</div>
              </div>
              <span className="text-xl font-bold text-gray-900">SureFire Heating</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-green-600 transition-colors font-medium"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Right Side - Emergency Call & Gas Safe Badge */}
          <div className="flex items-center gap-4">
            {/* Gas Safe Badge */}
            <div className="hidden sm:flex items-center gap-2 bg-green-50 px-3 py-2 rounded-lg border border-green-200">
              <Shield className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-green-800">Gas Safe</span>
            </div>

            <Button className="bg-green-600 hover:bg-green-700 text-white font-bold" size="lg">
              <Phone className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Emergency? Call Now →</span>
              <span className="sm:hidden">Call Now</span>
              <span className="ml-2">01782 XXX XXX</span>
            </Button>

            {/* Mobile Menu Trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-6 mt-6">
                  <div className="flex items-center gap-2">
                    <div className="bg-green-600 text-white p-2 rounded-lg">
                      <div className="w-6 h-6 flex items-center justify-center font-bold text-lg">SF</div>
                    </div>
                    <span className="text-xl font-bold">SureFire Heating</span>
                  </div>

                  <nav className="flex flex-col gap-4">
                    {navigationItems.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="text-lg font-medium text-gray-700 hover:text-green-600 transition-colors py-2"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </a>
                    ))}
                  </nav>

                  <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-lg border border-green-200 mt-4">
                    <Shield className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Gas Safe Registered</span>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  )
}
