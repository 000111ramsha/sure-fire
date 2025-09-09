"use client"

import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

export function CoverageSection() {
  const areas = [
    "Hanley",
    "Tunstall",
    "Fenton",
    "Longton",
    "Burslem",
    "Stoke",
    "Penkhull",
    "Shelton",
    "Meir",
    "Trentham",
    "Blurton",
    "Milton",
    "Norton-in-the-Moors",
    "Baddeley Green",
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">We cover all ST postcodes.</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Local engineers serving every corner of Stoke-on-Trent and surrounding areas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Areas List */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="h-5 w-5 text-green-600" />
              <h3 className="text-xl font-semibold text-slate-900">Service Areas</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {areas.map((area, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="justify-center py-2 px-4 text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
                >
                  {area}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-slate-500 mt-6">
              Don't see your area? Call us on <span className="font-semibold">01782 XXX XXX</span> - we may still be
              able to help.
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 h-80 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-500 font-medium">Interactive Map</p>
              <p className="text-sm text-slate-400 mt-1">Google Maps embed placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
