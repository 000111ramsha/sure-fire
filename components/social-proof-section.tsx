"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Called at 7am. Hot water back before breakfast.",
    author: "Tony",
    location: "Hanley",
    rating: 5,
  },
  {
    quote: "New boiler, same day. Ridiculously efficient.",
    author: "Sophie",
    location: "Fenton",
    rating: 5,
  },
  {
    quote: "No sales pitch. Just sorted it.",
    author: "Lee",
    location: "Burslem",
    rating: 5,
  },
]

export function SocialProofSection() {
  const handleSeeAllReviews = () => {
    // Mock navigation to reviews page
    console.log("[v0] Navigating to reviews page")
    alert("This would navigate to the full reviews page")
  }

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Over <span className="text-green-600">200</span> Stoke families trust SureFire every winter.
          </h2>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-slate-600 font-medium">4.9/5 from 200+ reviews</span>
          </div>
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden mb-8">
          <Carousel className="w-full max-w-xs mx-auto">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <Card className="bg-white shadow-lg border-0">
                    <CardContent className="p-6">
                      <Quote className="w-8 h-8 text-green-600 mb-4" />
                      <blockquote className="text-lg font-medium text-slate-900 mb-4">"{testimonial.quote}"</blockquote>
                      <div className="flex items-center justify-between">
                        <div>
                          <cite className="font-semibold text-slate-900 not-italic">
                            — {testimonial.author}, {testimonial.location}
                          </cite>
                        </div>
                        <div className="flex">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-green-600 mb-4" />
                <blockquote className="text-lg font-medium text-slate-900 mb-4">"{testimonial.quote}"</blockquote>
                <div className="flex items-center justify-between">
                  <div>
                    <cite className="font-semibold text-slate-900 not-italic">
                      — {testimonial.author}, {testimonial.location}
                    </cite>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Badges & Reviews Widget Placeholder */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Google Reviews Placeholder */}
          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-6 text-center">
              <div className="w-full h-32 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-slate-500">
                  <div className="font-bold text-lg mb-2">Google Reviews</div>
                  <div className="flex items-center justify-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span>4.9/5 (150+ reviews)</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-600">Live Google Reviews widget would appear here</p>
            </CardContent>
          </Card>

          {/* Trustpilot Placeholder */}
          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-6 text-center">
              <div className="w-full h-32 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-slate-500">
                  <div className="font-bold text-lg mb-2">Trustpilot</div>
                  <div className="flex items-center justify-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-green-500 text-green-500" />
                      ))}
                    </div>
                    <span>Excellent (50+ reviews)</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-600">Live Trustpilot widget would appear here</p>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={handleSeeAllReviews}
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-semibold"
          >
            See all reviews
          </Button>
        </div>
      </div>
    </section>
  )
}
