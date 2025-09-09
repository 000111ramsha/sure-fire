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
    <section className="relative min-h-[80vh] bg-gradient-to-br from-green-100 via-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[60vh]">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Boiler broken?{" "}
                <span className="relative">
                  Stoke's{" "}
                  <span className="font-serif italic text-green-600 font-black text-6xl lg:text-7xl relative -top-1">
                    fastest
                  </span>{" "}
                  fix
                </span>{" "}
                starts here.
              </h1>
              <p className="text-xl text-slate-700 max-w-lg">Fast, local, and guaranteed.</p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg">
                <div className="relative flex-1">
                  <Input
                    type="text"
                    placeholder="Enter your postcode (ST…)"
                    value={postcode}
                    onChange={handlePostcodeChange}
                    className={`text-lg h-14 w-full rounded-full border-2 pl-6 pr-12 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                      isValid === false 
                        ? "border-red-500 bg-red-50" 
                        : isValid === true 
                        ? "border-green-500 bg-green-50" 
                        : "border-gray-300 hover:border-green-400"
                    }`}
                  />
                  {isValid === true && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                  {isValid === false && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                  )}
                </div>
                <Button
                  onClick={handleCheckAvailability}
                  disabled={!isValid}
                  className="bg-green-600 hover:bg-green-700 text-white h-14 px-8 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Check availability
                </Button>
              </div>

              <p className="text-sm text-slate-600 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Stoke-on-Trent postcodes only (ST1–ST9)
              </p>

              <div className="flex flex-wrap gap-4 text-green-600 font-medium">
                <Button
                  variant="outline"
                  asChild
                  className="border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700 hover:border-green-700 bg-transparent"
                >
                  <a href="#booking">Book a Repair</a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700 hover:border-green-700 bg-transparent"
                >
                  <a href="#booking">Book an Install</a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700 hover:border-green-700 bg-transparent"
                >
                  <a href="tel:01782XXXXXX">call us</a>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div className="relative">
            <div className="relative bg-green-600 rounded-3xl p-8 transform rotate-3 shadow-2xl">
              <div className="bg-white rounded-2xl p-6 transform -rotate-3">
                <img
                  src={heroImage.src}
                  alt="Professional heating engineer"
                  className="w-full h-64 object-cover rounded-xl"
                />
                <div className="absolute bottom-4 left-4 bg-slate-900/80 text-white px-4 py-2 rounded-lg">
                  <span className="text-sm font-medium">Watch our local engineers at work</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="flex flex-col items-center gap-2">
                <Shield className="h-8 w-8 text-green-600" />
                <span className="text-sm font-medium text-slate-700">Gas Safe engineers</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <FileText className="h-8 w-8 text-green-600" />
                <span className="text-sm font-medium text-slate-700">Fixed labour menu</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Camera className="h-8 w-8 text-green-600" />
                <span className="text-sm font-medium text-slate-700">Before/after proof photos</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Award className="h-8 w-8 text-green-600" />
                <span className="text-sm font-medium text-slate-700">Digital pack (Benchmark, Gas Safe, warranty)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-4 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
            <span className="text-slate-700">Check out our 200+ reviews</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-green-500 text-green-500" />
              ))}
            </div>
            <span className="font-bold text-slate-900">Trustpilot</span>
          </div>
        </div>
      </div>
    </section>
  )
}
