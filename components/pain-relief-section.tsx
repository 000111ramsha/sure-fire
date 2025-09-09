"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight, Droplets, Thermometer, Users, Clock, Shield, PoundSterling } from "lucide-react"

export function PainReliefSection() {
  const scrollToBooking = () => {
    // Scroll to booking section (will be implemented later)
    const bookingSection = document.getElementById("booking-section")
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-green-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8 sm:mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            When heat fails,{" "}
            <span className="relative inline-block text-green-600">
              panic begins
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            We eliminate the stress with our fast, reliable solution
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-5 sm:space-y-6">
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-green-100 shadow-sm">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 text-gray-700">
                <div className="flex items-center gap-2 bg-green-50 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg">
                  <Droplets className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" />
                  <span className="text-sm sm:font-medium">Cold showers</span>
                </div>
                <div className="flex items-center gap-2 bg-green-50 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg">
                  <Thermometer className="h-4 w-4 sm:h-5 sm:w-5 text-red-500" />
                  <span className="text-sm sm:font-medium">Dead radiators</span>
                </div>
                <div className="flex items-center gap-2 bg-green-50 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 text-orange-500" />
                  <span className="text-sm sm:font-medium">Family stressed</span>
                </div>
              </div>

              <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-700">
                We've hardwired a single solution into Stoke's system:
              </p>

              <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-green-50 rounded-xl border border-green-200">
                <p className="text-base sm:text-xl font-bold text-gray-900 text-center">
                  Call SureFire → Fix begins → Home restored
                </p>
              </div>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
              {[
                { title: "No waiting", icon: <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" /> },
                { title: "No confusion", icon: <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" /> },
                { title: "No hidden fees", icon: <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" /> }
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 sm:gap-3 bg-white p-2 sm:p-3 rounded-lg border border-green-100 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  {benefit.icon}
                  <span className="text-xs sm:font-medium text-gray-800">{benefit.title}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={scrollToBooking}
              size="lg"
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 py-3 sm:py-4 text-base font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Get my instant quote
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Right Column - Visual Element */}
          <div className="relative">
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-green-100 shadow-lg relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-2 sm:top-4 right-2 sm:right-4 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-green-50 opacity-50"></div>
              <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-green-50 opacity-50"></div>
              <div className="absolute top-1/3 right-6 sm:right-10 w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-green-100 opacity-30"></div>
              
              {/* Header */}
              <div className="text-center mb-4 sm:mb-6 md:mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">Why Choose SureFire?</h3>
                <p className="text-sm sm:text-base text-gray-600">Trusted by 500+ Stoke families every winter</p>
              </div>

              {/* Content */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                <div className="bg-gradient-to-br from-white to-green-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 shadow-md border border-green-100 text-center transform hover:scale-105 transition-all duration-300 flex flex-col items-center group">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-green-100 flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:bg-green-200 transition-colors duration-300">
                    <Clock className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-green-600" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1 sm:mb-2">2 Hours</div>
                  <div className="text-xs sm:text-sm text-gray-700 font-medium">Average response</div>
                </div>

                <div className="bg-gradient-to-br from-white to-green-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 shadow-md border border-green-100 text-center transform hover:scale-105 transition-all duration-300 flex flex-col items-center group">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-green-100 flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:bg-green-200 transition-colors duration-300">
                    <Shield className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-green-600" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1 sm:mb-2">100%</div>
                  <div className="text-xs sm:text-sm text-gray-700 font-medium">Gas Safe certified</div>
                </div>

                <div className="bg-gradient-to-br from-white to-green-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 shadow-md border border-green-100 text-center transform hover:scale-105 transition-all duration-300 flex flex-col items-center group">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-green-100 flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:bg-green-200 transition-colors duration-300">
                    <PoundSterling className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-green-600" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1 sm:mb-2">Fixed</div>
                  <div className="text-xs sm:text-sm text-gray-700 font-medium">Transparent pricing</div>
                </div>
              </div>
              
              <div className="mt-4 sm:mt-6 md:mt-8 text-center">
                <div className="inline-flex items-center gap-2 bg-green-100 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
                  <span className="text-xs sm:text-sm text-green-800 font-medium">
                    Join 500+ satisfied customers this month
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
