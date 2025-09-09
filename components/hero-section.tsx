"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Star, Shield, FileText, Camera, Award } from "lucide-react"
import heroImage from "@/app/images/hero-image.jpg"

export function HeroSection() {
  const [postcode, setPostcode] = useState("")
  const [isValid, setIsValid] = useState<boolean | null>(null)

  const validatePostcode = (value: string) => {
    const stokePostcodeRegex = /^ST[1-9]\s?\d[A-Z]{2}$/i
    return stokePostcodeRegex.test(value.trim())
  }

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase()
    setPostcode(value)

    if (value.length >= 3) {
      setIsValid(validatePostcode(value))
    } else {
      setIsValid(null)
    }
  }

  const handleCheckAvailability = () => {
    if (validatePostcode(postcode)) {
      // Handle form submission
      console.log("Checking availability for:", postcode)
      // Scroll to booking section
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] bg-gradient-to-br from-green-100 via-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center min-h-[50vh]">
          {/* Left Column - Content */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
                Boiler broken?{" "}
                <span className="relative">
                  Stoke's{" "}
                  <span className="font-serif italic text-green-600 font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl relative -top-1">
                    fastest
                  </span>{" "}
                  fix
                </span>{" "}
                starts here.
              </h1>
              <p className="text-lg sm:text-xl text-slate-700 max-w-lg">Fast, local, and guaranteed.</p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg">
                <div className="relative flex-1">
                  <Input
                    type="text"
                    placeholder="Enter your postcode (ST…)"
                    value={postcode}
                    onChange={handlePostcodeChange}
                    className={`text-base sm:text-lg h-12 sm:h-14 w-full rounded-full border-2 pl-4 sm:pl-6 pr-10 sm:pr-12 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white/90 backdrop-blur-sm ${
                      isValid === false 
                        ? "border-red-500 bg-red-50/80" 
                        : isValid === true 
                        ? "border-green-500 bg-green-50/80" 
                        : "border-gray-300 hover:border-green-400"
                    }`}
                  />
                  {isValid === true && (
                    <div className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-green-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                  {isValid === false && (
                    <div className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                  )}
                </div>
                <Button
                  onClick={handleCheckAvailability}
                  disabled={!isValid}
                  className="bg-green-600 hover:bg-green-700 text-white h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Check availability
                </Button>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Stoke-on-Trent postcodes only (ST1–ST9)
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-4 text-green-600 font-medium">
                <Button
                  variant="outline"
                  asChild
                  className="border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700 hover:border-green-700 bg-transparent text-xs sm:text-sm h-8 sm:h-10 px-3 sm:px-4"
                >
                  <a href="#booking">Book a Repair</a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700 hover:border-green-700 bg-transparent text-xs sm:text-sm h-8 sm:h-10 px-3 sm:px-4"
                >
                  <a href="#booking">Book an Install</a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700 hover:border-green-700 bg-transparent text-xs sm:text-sm h-8 sm:h-10 px-3 sm:px-4"
                >
                  <a href="tel:01782XXXXXX">call us</a>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div className="relative">
            <div className="relative bg-green-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 transform rotate-2 sm:rotate-3 shadow-xl sm:shadow-2xl">
              <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-6 transform -rotate-2 sm:-rotate-3">
                <img
                  src={heroImage.src}
                  alt="Professional heating engineer"
                  className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg sm:rounded-xl"
                />
                <div className="absolute -bottom-2 sm:bottom-4 left-2 sm:left-4 bg-slate-900/80 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-lg">
                  <span className="text-xs sm:text-sm font-medium">Watch our local engineers at work</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16">
          <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
              <div className="flex flex-col items-center gap-1 sm:gap-2">
                <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">Gas Safe engineers</span>
              </div>
              <div className="flex flex-col items-center gap-1 sm:gap-2">
                <FileText className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">Fixed labour menu</span>
              </div>
              <div className="flex flex-col items-center gap-1 sm:gap-2">
                <Camera className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">Before/after photos</span>
              </div>
              <div className="flex flex-col items-center gap-1 sm:gap-2">
                <Award className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">Digital pack</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 text-center">
          <div className="inline-flex items-center gap-2 sm:gap-4 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 sm:px-6 sm:py-3 shadow-lg">
            <span className="text-sm sm:text-base text-slate-700">Check out our 200+ reviews</span>
            <div className="flex items-center gap-0.5 sm:gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 sm:h-5 sm:w-5 fill-green-500 text-green-500" />
              ))}
            </div>
            <span className="font-bold text-slate-900 text-sm sm:text-base">Trustpilot</span>
          </div>
        </div>
      </div>
    </section>
  )
}
