"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Quote, ArrowRight } from "lucide-react"

export function SureFireDifference() {
  const differences = [
    {
      title: "Local only: No franchises",
      description: "Stoke engineers who know your street.",
      backgroundImage: "/local-heating-engineer-working-in-stoke-on-trent-n.jpg",
    },
    {
      title: "Unbeatable pricing",
      description: "Clear labour menu. No surprises.",
      backgroundImage: "/transparent-pricing-calculator-for-heating-service.jpg",
    },
    {
      title: "Trusted brands",
      description: "Vaillant, Worcester Bosch, Baxi, Ideal.",
      backgroundImage: "/premium-boiler-brands-vaillant-worcester-bosch-dis.jpg",
    },
    {
      title: "Proof, not promises",
      description: "Before/after photos and digital documentation.",
      backgroundImage: "/before-after-boiler-installation-photos-documentat.jpg",
    },
    {
      title: "Fast response",
      description: "Installations as soon as 48 hours; repairs same/next day.",
      backgroundImage: "/fast-emergency-heating-repair-service-van.jpg",
    },
  ]

  const handleSeeHowItWorks = () => {
    console.log("[v0] See how it works clicked")
    alert("Process page would open here - showing step-by-step service flow")
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
            Why Stoke homeowners choose us—
            <span className="font-serif italic text-green-600 font-black">every time</span>.
          </h2>
        </div>

        <div className="space-y-6 mb-12">
          {/* First row: 2 equal cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {differences.slice(0, 2).map((difference, index) => (
              <Card
                key={index}
                className="bg-white border-green-200 hover:shadow-lg transition-all duration-200 hover:border-green-300 overflow-hidden"
              >
                <CardContent className="p-0 h-full relative min-h-[250px]">
                  <div className="absolute inset-0 bg-slate-800" />
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${difference.backgroundImage}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/40" />
                  <div className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
                    <h3 className="font-semibold mb-2 text-lg drop-shadow-lg">{difference.title}</h3>
                    <p className="leading-relaxed opacity-90 drop-shadow-md">{difference.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Second row: 3 equal cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {differences.slice(2, 5).map((difference, index) => (
              <Card
                key={index + 2}
                className="bg-white border-green-200 hover:shadow-lg transition-all duration-200 hover:border-green-300 overflow-hidden"
              >
                <CardContent className="p-0 h-full relative min-h-[250px]">
                  <div className="absolute inset-0 bg-slate-800" />
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${difference.backgroundImage}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/40" />
                  <div className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
                    <h3 className="font-semibold mb-2 text-lg drop-shadow-lg">{difference.title}</h3>
                    <p className="leading-relaxed opacity-90 drop-shadow-md">{difference.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-green-50 rounded-xl border border-green-200 p-8 mb-8 max-w-4xl mx-auto">
          <div className="flex items-start space-x-4">
            <Quote className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <blockquote className="text-lg text-slate-700 mb-4 italic leading-relaxed">
                "The minute it broke, I called SureFire. Fixed by sundown. That's all I needed."
              </blockquote>
              <div className="flex items-center space-x-3">
                <img
                  src="/professional-woman-with-glasses-smiling-headshot-p.jpg"
                  alt="Rachel from Hartshill"
                  className="w-10 h-10 rounded-full object-cover border-2 border-green-200"
                />
                <div>
                  <p className="font-medium text-slate-900">Rachel</p>
                  <p className="text-sm text-slate-500">Hartshill</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div
            role="button"
            tabIndex={0}
            onClick={handleSeeHowItWorks}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleSeeHowItWorks()
              }
            }}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 shadow-md hover:shadow-lg"
            style={
              {
                backgroundColor: "#16a34a !important",
                color: "#ffffff !important",
                border: "none",
                "--tw-bg-opacity": "1",
                "--tw-text-opacity": "1",
              } as React.CSSProperties
            }
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#15803d"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#16a34a"
            }}
          >
            <span style={{ color: "#ffffff !important" } as React.CSSProperties}>See how it works</span>
            <ArrowRight className="w-5 h-5" style={{ color: "#ffffff !important" } as React.CSSProperties} />
          </div>
        </div>
      </div>
    </section>
  )
}
