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
      <div className="bg-white px-4 py-2 sm:py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-green-600 text-white p-1.5 sm:p-2 rounded-lg">
                <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center font-bold text-base sm:text-lg">SF</div>
              </div>
              <span className="text-base sm:text-xl font-bold text-gray-900">SureFire</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-4 sm:gap-6">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm sm:text-base text-gray-700 hover:text-green-600 transition-colors font-medium"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Right Side - Emergency Call & Gas Safe Badge */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Gas Safe Badge */}
            <div className="hidden sm:flex items-center gap-2 bg-green-50 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg border border-green-200">
              <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
              <span className="text-xs sm:text-sm font-medium text-green-800">Gas Safe</span>
            </div>

            <Button className="bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm font-bold py-1.5 sm:py-2 px-2 sm:px-4" size="lg">
              <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Emergency? Call Now →</span>
              <span className="sm:hidden">Call Now</span>
              <span className="ml-1 sm:ml-2 text-xs sm:text-sm">01782 XXX XXX</span>
            </Button>

            {/* Mobile Menu Trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden p-1.5 sm:p-2">
                  <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[250px] sm:w-[300px]">
                <div className="flex flex-col gap-4 sm:gap-6 mt-4 sm:mt-6">
                  <div className="flex items-center gap-2">
                    <div className="bg-green-600 text-white p-1.5 sm:p-2 rounded-lg">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center font-bold text-base sm:text-lg">SF</div>
                    </div>
                    <span className="text-base sm:text-xl font-bold">SureFire</span>
                  </div>

                  <nav className="flex flex-col gap-3 sm:gap-4">
                    {navigationItems.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="text-base sm:text-lg font-medium text-gray-700 hover:text-green-600 transition-colors py-1.5 sm:py-2"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </a>
                    ))}
                  </nav>

                  <div className="flex items-center gap-2 bg-green-50 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg border border-green-200 mt-3 sm:mt-4">
                    <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
                    <span className="text-xs sm:text-sm font-medium text-green-800">Gas Safe Registered</span>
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
