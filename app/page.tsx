"use client"

import { useState } from "react"
import { SafetyBanner } from "@/components/safety-banner"
import { TopBar } from "@/components/top-bar"
import { HeroSection } from "@/components/hero-section"
import { PainReliefSection } from "@/components/pain-relief-section"
import { ServicesGrid } from "@/components/services-grid"
import { SureFireDifference } from "@/components/surefire-difference"
import { NarrativeSection } from "@/components/narrative-section"
import { PricingSection } from "@/components/pricing-section"
import { SocialProofSection } from "@/components/social-proof-section"
import { BookingSection } from "@/components/booking-section"
import { CoverageSection } from "@/components/coverage-section"
import { FaqsSection } from "@/components/faqs-section"
import { Footer } from "@/components/footer"
import { MobileCTABar } from "@/components/mobile-cta-bar"

// LCP Target: < 2.5s - Hero image should be preloaded, critical CSS inlined
// CLS Target: < 0.1 - All images should have explicit dimensions
// FID Target: < 100ms - Minimize JavaScript execution during initial load

export default function Home() {
  const [selectedService, setSelectedService] = useState<{
    name: string
    deposit: number
  } | null>(null)

  const handleServiceSelect = (serviceName: string, depositAmount: number) => {
    setSelectedService({ name: serviceName, deposit: depositAmount })
    // Scroll to booking section
    const bookingSection = document.getElementById("booking-section")
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleMobileBookNow = () => {
    const bookingSection = document.getElementById("booking-section")
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const startRefundTimer = () => {
    console.log("[v0] Booking submitted - starting 2-hour refund timer")
    setTimeout(() => {
      console.log("[v0] MOCK REFUND: 2 hours elapsed - automatic refund issued for unassigned booking")
    }, 7200000) // 2 hours in milliseconds

    // For demo purposes, also log after 5 seconds
    setTimeout(() => {
      console.log("[v0] DEMO: Refund would be issued now (2 hours simulated)")
    }, 5000)
  }

  return (
    <div className="min-h-screen bg-background">
      <SafetyBanner />
      <TopBar />
      <HeroSection />
      <PainReliefSection />
      <ServicesGrid onServiceSelect={handleServiceSelect} />
      <SureFireDifference />
      <NarrativeSection />
      <PricingSection />
      <SocialProofSection />
      <div id="booking-section">
        <BookingSection prefilledService={selectedService} onBookingSubmit={startRefundTimer} />
      </div>
      <CoverageSection />
      <FaqsSection />
      <Footer />
      <MobileCTABar onBookNow={handleMobileBookNow} />
      <div className="h-12 md:hidden" />
    </div>
  )
}
