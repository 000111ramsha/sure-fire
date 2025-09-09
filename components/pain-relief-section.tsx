"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight, Droplets, Thermometer, Users } from "lucide-react"

export function PainReliefSection() {
  const scrollToBooking = () => {
    // Scroll to booking section (will be implemented later)
    const bookingSection = document.getElementById("booking-section")
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      className="py-8"
      style={{
        background: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%) !important",
        minHeight: "400px",
      }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-6">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
            style={{
              color: "#ffffff !important",
            }}
          >
            When heat fails,{" "}
            <span
              className="relative"
              style={{
                color: "#22c55e !important", // Changed to brighter green for better visibility
                fontWeight: "900 !important",
                textShadow: "none !important",
              }}
            >
              panic begins
              <div
                className="absolute -bottom-2 left-0 w-full h-1 rounded-full"
                style={{ backgroundColor: "#22c55e !important" }} // Updated underline to match text color
              ></div>
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-center">
          {/* Left Column - Content */}
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-3 text-base md:text-lg">
                <div
                  className="flex items-center gap-3"
                  style={{
                    color: "#ffffff !important",
                    textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                  }}
                >
                  <Droplets className="h-6 w-6 text-blue-300 flex-shrink-0" />
                  <span>Cold showers.</span>
                  <Thermometer className="h-6 w-6 text-red-300 flex-shrink-0 ml-4" />
                  <span>Dead radiators.</span>
                  <Users className="h-6 w-6 text-orange-300 flex-shrink-0 ml-4" />
                  <span>Family stressed.</span>
                </div>

                <p
                  className="leading-relaxed"
                  style={{
                    color: "#ffffff !important",
                    textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                  }}
                >
                  We've hardwired a single solution into Stoke's system:
                </p>

                <div
                  className="p-4 rounded-xl border-l-4"
                  style={{
                    backgroundColor: "rgba(22, 163, 74, 0.7) !important",
                    borderColor: "#bbf7d0 !important",
                  }}
                >
                  <p
                    className="font-semibold text-lg"
                    style={{
                      color: "#ffffff !important",
                      textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                    }}
                  >
                    Call SureFire → Fix begins → Home restored
                  </p>
                </div>
              </div>
            </div>

            {/* Benefits Grid */}
            <div className="grid sm:grid-cols-3 gap-3">
              {["No waiting", "No confusion", "No hidden fees"].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-white p-3 rounded-lg border border-green-100 shadow-sm"
                >
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="font-medium text-gray-800">{benefit}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={scrollToBooking}
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 text-base font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 group"
            >
              Start my fix
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Right Column - Visual Element */}
          <div className="relative">
            <div
              className="rounded-3xl p-6 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%) !important",
              }}
            >
              {/* Decorative elements */}
              <div
                className="absolute top-4 right-4 w-20 h-20 rounded-full"
                style={{ backgroundColor: "rgba(34, 197, 94, 0.3) !important" }}
              ></div>
              <div
                className="absolute bottom-8 left-8 w-16 h-16 rounded-full"
                style={{ backgroundColor: "rgba(74, 222, 128, 0.2) !important" }}
              ></div>

              {/* Content */}
              <div className="relative z-10 text-center space-y-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-green-600 mb-2">2 Hours</div>
                  <div className="text-gray-700 font-medium">Average response time</div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
                  <div className="text-gray-700 font-medium">Gas Safe certified</div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-green-600 mb-2">Fixed</div>
                  <div className="text-gray-700 font-medium">Transparent pricing</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
