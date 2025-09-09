"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Star, Shield, FileText, Camera, Award } from "lucide-react"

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
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3"
                    viewBox="0 0 300 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 6C50 2 100 2 150 6C200 10 250 10 295 6"
                      stroke="#16a34a"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                starts here.
              </h1>
              <p className="text-xl text-slate-700 max-w-lg">Fast, local, and guaranteed.</p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg">
                <Input
                  type="text"
                  placeholder="Enter postcode (ST…)"
                  value={postcode}
                  onChange={handlePostcodeChange}
                  className={`text-lg h-14 flex-1 rounded-full border-2 ${
                    isValid === false ? "border-red-500" : isValid === true ? "border-green-500" : "border-gray-200"
                  }`}
                />
                <Button
                  onClick={handleCheckAvailability}
                  disabled={!isValid}
                  className="bg-green-600 hover:bg-green-700 text-white h-14 px-8 text-lg font-semibold rounded-full"
                >
                  Check availability
                </Button>
              </div>

              <p className="text-sm text-slate-600">Stoke-on-Trent postcodes only (ST1–ST9)</p>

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
                  src="/professional-heating-engineer-fixing-modern-boiler.jpg"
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
