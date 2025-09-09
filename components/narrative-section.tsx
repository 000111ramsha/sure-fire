"use client"

import { Button } from "@/components/ui/button"

export function NarrativeSection() {
  const scrollToBooking = () => {
    const bookingSection = document.getElementById("booking-section")
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative py-24 bg-green-800 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
          Boiler breakdowns aren't a crisis—if you know who to call.
        </h2>

        <div className="max-w-3xl mx-auto mb-12">
          <p className="text-xl md:text-2xl text-green-100 leading-relaxed font-medium">
            Stoke runs on heat. Heat runs on confidence. Confidence runs on SureFire. When the cold hits, you won't
            think twice. You'll pick up the phone—and we'll already be halfway there.
          </p>
        </div>

        <Button
          onClick={scrollToBooking}
          size="lg"
          className="bg-white hover:bg-green-50 text-green-600 border-2 border-green-600 px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
        >
          Schedule my repair
        </Button>
      </div>
    </section>
  )
}
