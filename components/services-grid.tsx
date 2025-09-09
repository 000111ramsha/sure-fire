"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Wrench, Home, Settings, FileCheck, Thermometer, Shield } from "lucide-react"

const services = [
  {
    id: "repair",
    title: "Boiler Repair",
    description: "Emergency and routine boiler repairs by Gas Safe engineers",
    icon: Wrench,
    deposit: 40,
    color: "text-green-600",
  },
  {
    id: "install",
    title: "Boiler Install",
    description: "New boiler installations with 10-year warranty",
    icon: Home,
    deposit: 150,
    color: "text-green-700",
  },
  {
    id: "service",
    title: "Annual Service",
    description: "Keep your boiler running efficiently and safely",
    icon: Settings,
    deposit: 20,
    color: "text-green-600",
  },
  {
    id: "cp12",
    title: "CP12 Certificate",
    description: "Landlord gas safety certificates and inspections",
    icon: FileCheck,
    deposit: 10,
    color: "text-green-500",
  },
  {
    id: "powerflush",
    title: "Powerflush",
    description: "Remove sludge and debris from your heating system",
    icon: Thermometer,
    deposit: 30,
    color: "text-green-700",
  },
  {
    id: "breakdown",
    title: "Breakdown Cover",
    description: "24/7 emergency breakdown cover and support",
    icon: Shield,
    deposit: 25,
    color: "text-green-600",
  },
]

interface ServicesGridProps {
  onServiceSelect?: (serviceName: string, depositAmount: number) => void
}

export function ServicesGrid({ onServiceSelect }: ServicesGridProps) {
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    name: "",
  })

  const handleServiceClick = (service: (typeof services)[0]) => {
    if (onServiceSelect) {
      // Route to booking form with pre-filled service
      onServiceSelect(service.title, service.deposit)
    } else {
      // Fallback to payment modal
      setSelectedService(service)
      setIsModalOpen(true)
    }
  }

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedService) {
      console.log(`[v0] Deposit paid: £${selectedService.deposit} for ${selectedService.title}`)
      console.log(`[v0] Payment data:`, paymentData)
      setIsModalOpen(false)
      setPaymentData({ cardNumber: "", expiryDate: "", cvv: "", name: "" })
      // In a real app, this would integrate with Stripe or another payment processor
    }
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Boiler trouble? We handle it all.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional heating services across Stoke-on-Trent. Book your deposit to secure a Gas Safe engineer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {services.map((service) => {
            const IconComponent = service.icon
            return (
              <Card
                key={service.id}
                className="bg-white hover:shadow-lg transition-all duration-300 border border-green-100 rounded-2xl overflow-hidden group"
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-4 rounded-full bg-green-50 w-fit group-hover:bg-green-100 transition-colors duration-300">
                    <IconComponent className={`h-8 w-8 ${service.color}`} />
                  </div>
                  <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                  <CardDescription className="text-sm text-gray-600 mt-2">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center pt-4">
                  <div className="mb-5">
                    <span className="text-3xl font-bold text-gray-900">£{service.deposit}</span>
                    <span className="text-sm text-gray-600 ml-1">deposit</span>
                  </div>
                  <Button
                    onClick={() => handleServiceClick(service)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    {onServiceSelect ? "Book This Service" : "Book Now"}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="bg-green-50 rounded-2xl p-6 max-w-4xl mx-auto border border-green-100">
          <div className="text-center">
            <p className="text-green-800">
              <span className="font-bold">Deposits are part of your total, not extra.</span> If we can't assign a Gas Safe engineer within 2 hours, we refund automatically.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-green-700 text-sm font-medium border border-green-200">
                ✓ 24/7 Emergency Support
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-green-700 text-sm font-medium border border-green-200">
                ✓ 10-Year Warranty
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-green-700 text-sm font-medium border border-green-200">
                ✓ Fixed Pricing
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Secure Your Booking</DialogTitle>
            <DialogDescription>
              Pay £{selectedService?.deposit} deposit for {selectedService?.title}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handlePayment} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Cardholder Name</Label>
              <Input
                id="name"
                placeholder="John Smith"
                value={paymentData.name}
                onChange={(e) => setPaymentData((prev) => ({ ...prev, name: e.target.value }))}
                required
                className="rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={paymentData.cardNumber}
                onChange={(e) => setPaymentData((prev) => ({ ...prev, cardNumber: e.target.value }))}
                required
                className="rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                  value={paymentData.expiryDate}
                  onChange={(e) => setPaymentData((prev) => ({ ...prev, expiryDate: e.target.value }))}
                  required
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  value={paymentData.cvv}
                  onChange={(e) => setPaymentData((prev) => ({ ...prev, cvv: e.target.value }))}
                  required
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="flex-1 rounded-xl">
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-xl">
                Pay £{selectedService?.deposit}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}